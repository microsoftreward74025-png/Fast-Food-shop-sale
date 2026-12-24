import { type FormEvent, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { BUDGET_OPTIONS, PROJECT_TYPE_OPTIONS } from '../data/studioData';
import { type InquiryFormInput, validateInquiry } from '../utils/portfolio';

interface ContactSectionProps {
  preferredProjectType?: string;
}

const INITIAL_FORM: InquiryFormInput = {
  name: '',
  email: '',
  projectType: 'Residential',
  budget: '$500k – $1.2M',
  message: '',
};

export function ContactSection({ preferredProjectType }: ContactSectionProps) {
  const [form, setForm] = useState<InquiryFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [submitted, setSubmitted] = useState<InquiryFormInput | null>(null);

  useEffect(() => {
    if (preferredProjectType) {
      setForm((prev) => ({ ...prev, projectType: preferredProjectType }));
      setSubmitted(null);
      setErrors((prev) => ({ ...prev, projectType: undefined }));
    }
  }, [preferredProjectType]);

  function handleChange(field: keyof InquiryFormInput, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateInquiry(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitted({
      name: form.name.trim(),
      email: form.email.trim(),
      projectType: form.projectType,
      budget: form.budget,
      message: form.message.trim(),
    });
  }

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: Direct contact info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#575752]">New Commissions</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#141413]">
              Tell us about your site or project.
            </h2>
            <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.65] text-[#575752]">
              We respond to every project inquiry within two business days with initial availability for our 2027 schedule.
            </p>

            <dl className="mt-10 space-y-6 border-t border-[#E2E2DC] pt-8 text-sm">
              <div>
                <dt className="text-xs text-[#575752]">Direct Email</dt>
                <dd className="mt-1">
                  <a
                    href="mailto:studio@northfield.example"
                    className="font-medium text-[#141413] border-b border-[#141413]/30 hover:border-[#141413]"
                  >
                    studio@northfield.example
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575752]">Seattle Studio</dt>
                <dd className="mt-1 text-[#141413]">
                  214 First Avenue S, Suite 400 · Seattle, WA 98104
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575752]">Zurich Workshop</dt>
                <dd className="mt-1 text-[#141413]">
                  Limmatquai 82 · 8001 Zürich, Switzerland
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Validated inquiry form or confirmation state */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#E2E2DC] bg-[#F1F1ED]/55 p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1B4332] text-white">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-[#141413]">
                    Inquiry received
                  </h3>
                  <p className="mt-2 max-w-[48ch] text-[15px] leading-[1.65] text-[#575752]">
                    Thank you, {submitted.name}. Our partners have noted your {submitted.projectType.toLowerCase()} inquiry ({submitted.budget}) and will reply to{' '}
                    <span className="text-[#141413] font-medium">{submitted.email}</span> within two business days.
                  </p>

                  <div className="mt-6 rounded-md border border-[#E2E2DC] bg-[#FAFAF8] p-4 text-sm text-[#575752]">
                    <p className="text-xs font-medium text-[#141413] mb-1">Summary submitted</p>
                    <p className="leading-[1.6]">{submitted.message}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#141413] bg-transparent px-5 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-medium text-[#141413]"
                      >
                        Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                        placeholder="Hannah Lindholm"
                        className={`mt-2 block w-full min-h-[44px] rounded-md border bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#575752]/65 transition-colors focus:border-[#1B4332] focus:outline-none ${
                          errors.name ? 'border-[#9B2226]' : 'border-[#D5D5CE]'
                        }`}
                      />
                      {errors.name && (
                        <p id="inquiry-name-error" className="mt-1.5 text-xs text-[#9B2226]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-medium text-[#141413]"
                      >
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                        placeholder="name@organization.com"
                        className={`mt-2 block w-full min-h-[44px] rounded-md border bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#575752]/65 transition-colors focus:border-[#1B4332] focus:outline-none ${
                          errors.email ? 'border-[#9B2226]' : 'border-[#D5D5CE]'
                        }`}
                      />
                      {errors.email && (
                        <p id="inquiry-email-error" className="mt-1.5 text-xs text-[#9B2226]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-type"
                        className="block text-sm font-medium text-[#141413]"
                      >
                        Project Type
                      </label>
                      <select
                        id="inquiry-type"
                        name="projectType"
                        value={form.projectType}
                        onChange={(e) => handleChange('projectType', e.target.value)}
                        aria-invalid={Boolean(errors.projectType)}
                        className={`mt-2 block w-full min-h-[44px] rounded-md border bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141413] transition-colors focus:border-[#1B4332] focus:outline-none ${
                          errors.projectType ? 'border-[#9B2226]' : 'border-[#D5D5CE]'
                        }`}
                      >
                        {PROJECT_TYPE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="mt-1.5 text-xs text-[#9B2226]">{errors.projectType}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-budget"
                        className="block text-sm font-medium text-[#141413]"
                      >
                        Estimated Budget
                      </label>
                      <select
                        id="inquiry-budget"
                        name="budget"
                        value={form.budget}
                        onChange={(e) => handleChange('budget', e.target.value)}
                        aria-invalid={Boolean(errors.budget)}
                        className={`mt-2 block w-full min-h-[44px] rounded-md border bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#141413] transition-colors focus:border-[#1B4332] focus:outline-none ${
                          errors.budget ? 'border-[#9B2226]' : 'border-[#D5D5CE]'
                        }`}
                      >
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="mt-1.5 text-xs text-[#9B2226]">{errors.budget}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-medium text-[#141413]"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                      placeholder="Share your location, approximate square footage, and target timeline."
                      className={`mt-2 block w-full rounded-md border bg-[#FAFAF8] px-3.5 py-3 text-sm leading-[1.6] text-[#141413] placeholder:text-[#575752]/65 transition-colors focus:border-[#1B4332] focus:outline-none ${
                        errors.message ? 'border-[#9B2226]' : 'border-[#D5D5CE]'
                      }`}
                    />
                    {errors.message && (
                      <p id="inquiry-message-error" className="mt-1.5 text-xs text-[#9B2226]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#575752]">
                      We reply to all new inquiries within two business days.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1B4332] px-6 py-3 text-sm font-medium text-white hover:bg-[#143225] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      Send Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
