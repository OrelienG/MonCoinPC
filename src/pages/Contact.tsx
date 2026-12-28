import { categories, getCategory, type Category } from '../content/categories';
import { useEffect, useRef, useState, ChangeEvent, FormEvent } from 'react';
import { useForm } from '@formspree/react';
import {
  CheckCircleIcon,
  ChevronDownIcon,
  EnvelopeIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';
import { Link, useSearchParams } from 'react-router-dom';
import { trackConversion } from '../lib/conversions';
import { PricingTerms } from '../components/PricingTerms';
import { ServiceArea } from '../components/ServiceArea';

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
  category: Category;
};

export const Contact = () => {
  const [searchParams] = useSearchParams();
  const [state, handleSubmit] = useForm('mjkylbaq');
  const successHeading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const submittedCategory = useRef<Category>('Autre');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
    category: 'Autre',
  });

  useEffect(() => {
    setFormData((current) => ({
      ...current,
      category: getCategory(searchParams.get('category')),
    }));
  }, [searchParams]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    if (!started.current) {
      started.current = true;
      trackConversion('form_start', name === 'category' ? getCategory(value) : formData.category);
    }
    setFormData((current) => ({
      ...current,
      [name]: name === 'category' ? getCategory(value) : value,
    }));
    if (validationError && (e.target.name === 'email' || e.target.name === 'phone')) {
      setValidationError(null);
    }
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmissionError(null);

    const phone = formData.phone.trim();
    if (!formData.email.trim() && !phone) {
      setValidationError('Indiquez un téléphone ou un e-mail pour que je puisse vous répondre.');
      document.getElementById('email')?.focus();
      return;
    }

    if (phone && !/^\+?[0-9]{7,15}$/.test(phone.replace(/[\s().-]/g, ''))) {
      setValidationError(
        'Vérifiez votre numéro de téléphone, par exemple 06 12 34 56 78. Vous pouvez aussi laisser ce champ vide et indiquer votre e-mail.',
      );
      document.getElementById('phone')?.focus();
      return;
    }
    setValidationError(null);
    submittedCategory.current = formData.category;
    try {
      await handleSubmit(e);
    } catch {
      setSubmissionError(
        'La demande n’a pas pu être envoyée. Réessayez ou appelez le 06 66 39 75 17.',
      );
    }
  };

  const selectedCategory = categories[formData.category];
  const submissionFailed = state.errors && Object.keys(state.errors).length > 0;

  useEffect(() => {
    if (state.succeeded) {
      successHeading.current?.focus();
      trackConversion('form_success', submittedCategory.current);
    }
  }, [state.succeeded]);

  return (
    <>
      <section className="page-surface relative overflow-hidden px-4 py-6 sm:px-6 md:py-12">
        <div className="relative mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <div>
            <h1 className="text-4xl font-bold leading-tight text-dark sm:text-5xl">
              Contact et devis
            </h1>
            <p className="mt-3 max-w-lg text-lg leading-relaxed text-subtle">
              Interventions et dépôts de matériel uniquement sur rendez-vous.
            </p>

            <div className="mt-5 grid gap-3">
              <a
                href="tel:+33666397517"
                data-conversion="phone_click"
                className="group flex min-h-20 items-center gap-4 rounded-2xl border border-primary/15 bg-surface p-5 text-dark shadow-[0_8px_28px_rgba(23,36,44,0.07)] transition hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_14px_34px_rgba(23,36,44,0.11)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <PhoneIcon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-subtle">Appelez-moi</span>
                  <span className="mt-1 block text-lg font-semibold group-hover:underline">
                    06 66 39 75 17
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-subtle">
                    En général, du lundi au samedi de 10 h à 20 h et le dimanche de 10 h à 18 h. Si
                    je suis en intervention, je vous rappelle.
                  </span>
                </span>
              </a>
              <a
                href="mailto:contact@moncoinpc.fr"
                data-conversion="email_click"
                className="group flex min-h-20 items-center gap-4 rounded-2xl border border-dark/8 bg-surface p-5 text-dark shadow-[0_8px_28px_rgba(23,36,44,0.07)] transition hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_14px_34px_rgba(23,36,44,0.11)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <EnvelopeIcon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-subtle">Écrivez-moi directement</span>
                  <span className="mt-1 block break-all font-semibold group-hover:underline">
                    contact@moncoinpc.fr
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div
            id="devis"
            tabIndex={-1}
            className="rounded-2xl border border-dark/8 bg-surface p-5 shadow-[0_16px_48px_rgba(23,36,44,0.09)] sm:p-8 lg:col-start-2 lg:row-start-1 lg:row-span-2"
          >
            {state.succeeded ? (
              <div
                className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                role="status"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <CheckCircleIcon className="h-9 w-9" aria-hidden="true" />
                </span>
                <h2
                  ref={successHeading}
                  tabIndex={-1}
                  className="mt-5 text-3xl font-bold text-dark"
                >
                  Votre demande est bien envoyée
                </h2>
                <p className="mt-3 max-w-lg text-lg leading-relaxed text-subtle">
                  Je reviens vers vous dès que possible pour comprendre le besoin, confirmer la
                  solution adaptée et vous annoncer le tarif avant toute intervention.
                </p>
                <a
                  href="tel:+33666397517"
                  data-conversion="phone_click"
                  className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 font-semibold text-dark transition hover:bg-[#ff8247]"
                >
                  <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  Appeler si besoin
                </a>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-semibold text-dark">Demander un devis</h2>

                <form
                  aria-label="Demande de devis"
                  aria-busy={state.submitting}
                  action="https://formspree.io/f/mjkylbaq"
                  method="post"
                  onSubmit={handleFormSubmit}
                  className="mt-4 space-y-5"
                >
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-5">
                    <div className="min-w-0">
                      <label htmlFor="category" className="block text-sm font-medium text-dark">
                        Votre besoin
                      </label>
                      <div className="relative mt-2">
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className="block min-h-12 w-full appearance-none rounded-xl border border-subtle bg-surface py-3 pl-4 pr-10 transition focus:border-dark focus:outline-2 focus:outline-offset-2 focus:outline-dark forced-colors:appearance-auto"
                        >
                          {Object.entries(categories).map(([value, category]) => (
                            <option key={value} value={value}>
                              {'shortLabel' in category ? category.shortLabel : category.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDownIcon
                          aria-hidden="true"
                          strokeWidth={2}
                          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-dark forced-colors:hidden"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-dark">
                        Nom <span className="font-normal text-subtle">(obligatoire)</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        className="mt-2 min-h-12 w-full rounded-xl border border-subtle px-4 py-3 transition focus:border-dark focus:outline-2 focus:outline-offset-2 focus:outline-dark"
                      />
                    </div>
                  </div>

                  <fieldset className="min-w-0 space-y-4">
                    <legend className="text-base font-semibold text-dark">
                      Comment vous répondre ?
                    </legend>
                    <p id="contact-method-hint" className="text-sm leading-relaxed text-subtle">
                      Renseignez votre e-mail ou votre téléphone. Un seul suffit.
                    </p>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-dark">
                        E-mail
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        inputMode="email"
                        aria-invalid={
                          validationError && !formData.phone.trim() ? 'true' : undefined
                        }
                        aria-describedby={
                          validationError && !formData.phone.trim()
                            ? 'contact-method-hint contact-method-error'
                            : 'contact-method-hint'
                        }
                        className="mt-2 min-h-12 w-full rounded-xl border border-subtle px-4 py-3 transition focus:border-dark focus:outline-2 focus:outline-offset-2 focus:outline-dark"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-dark">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Ex: 0612345678"
                        autoComplete="tel"
                        inputMode="tel"
                        aria-invalid={validationError ? 'true' : undefined}
                        aria-describedby={
                          validationError
                            ? 'contact-method-hint contact-method-error'
                            : 'contact-method-hint'
                        }
                        className="mt-2 min-h-12 w-full rounded-xl border border-subtle px-4 py-3 transition focus:border-dark focus:outline-2 focus:outline-offset-2 focus:outline-dark"
                      />
                    </div>
                    {validationError && (
                      <p
                        id="contact-method-error"
                        className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                        role="alert"
                      >
                        {validationError}
                      </p>
                    )}
                  </fieldset>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-dark">
                      Votre demande <span className="font-normal text-subtle">(obligatoire)</span>
                    </label>
                    <p id="message-hint" className="mt-2 text-sm leading-relaxed text-subtle">
                      {'detail' in selectedCategory && selectedCategory.detail + ' '}
                      Pour un déplacement, précisez votre commune.
                    </p>
                    <textarea
                      aria-describedby="message-hint"
                      onFocus={({ currentTarget }) =>
                        currentTarget.scrollIntoView({ block: 'nearest', behavior: 'instant' })
                      }
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="mt-2 w-full rounded-xl border border-subtle px-4 py-3 transition focus:border-dark focus:outline-2 focus:outline-offset-2 focus:outline-dark"
                      placeholder={selectedCategory.example}
                      maxLength={2000}
                    ></textarea>
                  </div>

                  {(submissionFailed || submissionError) && (
                    <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
                      {submissionError ??
                        'La demande n’a pas pu être envoyée. Vérifiez votre connexion puis réessayez, ou appelez-moi au 06 66 39 75 17.'}
                    </p>
                  )}

                  <p className="text-sm leading-relaxed text-subtle">
                    Les informations envoyées servent uniquement à répondre à votre demande. Elles
                    sont transmises via Formspree. Consultez les{' '}
                    <Link
                      to="/legal-notice"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-dark underline underline-offset-2"
                    >
                      informations sur vos données (nouvel onglet)
                    </Link>
                    .
                  </p>

                  <div>
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="min-h-12 w-full rounded-xl bg-brand px-6 py-3 font-semibold text-dark shadow-md transition hover:bg-[#ff8247] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {state.submitting ? 'Envoi de votre demande…' : 'Envoyer ma demande'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
          <div className="max-w-lg rounded-2xl bg-primary-soft px-5 py-4 text-base leading-relaxed text-dark lg:col-start-1 lg:row-start-2">
            <h2 className="mb-2 text-lg font-semibold text-dark">Lieu de l’intervention</h2>
            Pour une réparation, vous pouvez déposer votre matériel à La
            Ville-aux-Bois-lès-Pontavert ou demander une intervention à domicile. Les cours ont lieu
            chez vous ou à distance. Le montage accompagné se déroule chez vous.
            <div className="mt-4 border-t border-dark/10 pt-4">
              <ServiceArea />
            </div>
            <div className="mt-4 border-t border-dark/10 pt-4">
              <h2 className="mb-2 text-lg font-semibold text-dark">Tarifs et diagnostic</h2>
              <PricingTerms />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
