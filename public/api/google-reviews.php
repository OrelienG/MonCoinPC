<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$rootDirectory = dirname(__DIR__);
$secretPath = $rootDirectory . DIRECTORY_SEPARATOR . 'moncoinpc-google.php';
$cachePath = $rootDirectory . DIRECTORY_SEPARATOR . 'moncoinpc-google-reviews-cache.json';
$lockPath = $rootDirectory . DIRECTORY_SEPARATOR . 'moncoinpc-google-reviews-refresh.lock';
function respondFromCache(string $cachePath, bool $allowStale = false): bool
{
    if (!is_file($cachePath)) {
        return false;
    }

    $content = file_get_contents($cachePath);
    if ($content === false) {
        return false;
    }

    $cached = json_decode($content, true);
    if (!is_array($cached)) {
        return false;
    }
    $updatedAt = isset($cached['updatedAt']) && is_string($cached['updatedAt'])
        ? strtotime($cached['updatedAt']) : false;
    $age = $updatedAt === false ? -1 : time() - $updatedAt;
    // FTP can change filemtime without refreshing the data itself.
    if ($age < 0 || $age >= ($allowStale ? 172800 : 86400) ||
        !is_int($cached['reviewCount'] ?? null) || $cached['reviewCount'] < 0 ||
        !is_numeric($cached['rating'] ?? null) || $cached['rating'] < 0 || $cached['rating'] > 5) {
        return false;
    }
    header('X-Reviews-Cache: ' . ($allowStale ? 'stale' : 'fresh'));
    if (!$allowStale) {
        header('Cache-Control: public, max-age=300');
    }
    echo $content;
    return true;
}

function googleRequest(
    string $url,
    string $apiKey,
    ?array $payload = null,
    ?string $fieldMask = null
): array
{
    $curl = curl_init($url);
    $headers = [
        'Content-Type: application/json',
        'X-Goog-Api-Key: ' . $apiKey,
    ];

    if ($fieldMask !== null) {
        $headers[] = 'X-Goog-FieldMask: ' . $fieldMask;
    }

    curl_setopt_array($curl, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_HTTPHEADER => $headers,
    ]);

    if ($payload !== null) {
        curl_setopt($curl, CURLOPT_POST, true);
        curl_setopt($curl, CURLOPT_POSTFIELDS, json_encode($payload));
    }

    $response = curl_exec($curl);
    $status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);

    if (!is_string($response) || $status < 200 || $status >= 300) {
        throw new RuntimeException('Google Places HTTP ' . $status);
    }

    $decoded = json_decode($response, true, 512, JSON_THROW_ON_ERROR);
    return is_array($decoded) ? $decoded : [];
}

if (respondFromCache($cachePath)) {
    exit;
}

if (!is_file($secretPath)) {
    http_response_code(503);
    echo json_encode(['error' => 'Reviews are not configured']);
    exit;
}

$configuration = require $secretPath;
$apiKey = is_array($configuration) ? ($configuration['apiKey'] ?? '') : '';

if (!is_string($apiKey) || $apiKey === '') {
    http_response_code(503);
    echo json_encode(['error' => 'Reviews are not configured']);
    exit;
}

// Limit retries and concurrent refreshes if Google is unavailable.
$refreshLock = @fopen($lockPath, 'c');
if ($refreshLock === false || !flock($refreshLock, LOCK_EX | LOCK_NB) ||
    (time() - filemtime($lockPath)) < 300 && filesize($lockPath) > 0) {
    if (respondFromCache($cachePath, true)) {
        exit;
    }
    http_response_code(503);
    header('Retry-After: 300');
    echo json_encode(['error' => 'Reviews are temporarily unavailable']);
    exit;
}
ftruncate($refreshLock, 0);
fwrite($refreshLock, (string) time());
fflush($refreshLock);

try {
    // Public, verified ID of Mon Coin PC; no paid Text Search is needed.
    $placeId = $configuration['placeId'] ?? 'ChIJNff71LGl6UcR82dWI-Wmhd4';
    if (!is_string($placeId) || !preg_match('/^[A-Za-z0-9_-]+$/', $placeId)) {
        throw new RuntimeException('Invalid Google place ID configuration');
    }
    $place = googleRequest(
        'https://places.googleapis.com/v1/places/' . rawurlencode($placeId) . '?languageCode=fr&regionCode=FR',
        $apiKey,
        null,
        'rating,userRatingCount,reviews,googleMapsUri'
    );
    if (!is_int($place['userRatingCount'] ?? null) || $place['userRatingCount'] < 0 ||
        !is_numeric($place['rating'] ?? null) || $place['rating'] < 0 || $place['rating'] > 5) {
        throw new RuntimeException('Google returned incomplete review data');
    }
    $result = [
        'rating' => $place['rating'] ?? null,
        'reviewCount' => $place['userRatingCount'] ?? null,
        'googleMapsUri' => $place['googleMapsUri'] ?? null,
        'reviews' => array_slice($place['reviews'] ?? [], 0, 3),
        'updatedAt' => gmdate(DATE_ATOM),
    ];

    $encoded = json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if (!is_string($encoded)) {
        throw new RuntimeException('Reviews could not be encoded');
    }

    if (@file_put_contents($cachePath, $encoded, LOCK_EX) === false) {
        error_log('Mon Coin PC reviews: cache is not writable');
    }
    header('Cache-Control: public, max-age=300');
    header('X-Reviews-Cache: refreshed');
    echo $encoded;
} catch (Throwable $error) {
    error_log('Mon Coin PC reviews: ' . $error->getMessage());
    if (respondFromCache($cachePath, true)) {
        exit;
    }

    http_response_code(502);
    echo json_encode(['error' => 'Reviews are temporarily unavailable']);
}
