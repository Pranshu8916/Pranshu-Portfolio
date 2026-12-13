import { useState } from 'react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import FadeUp from '../components/FadeUp';
import {
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  CopyIcon,
  CheckIcon,
  SendIcon,
  LoaderIcon,
  AlertCircleIcon,
} from '../components/Icons';

const SHOW_PHONE = false;
const EMAIL_ADDRESS = 'pranshubodara200@gmail.com';
const ROLE_OPTIONS = ['Student', 'Recruiter', 'Company', 'Other'];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.firstName.trim()) {
      nextErrors.firstName = 'Please enter your first name.';
    }
    if (!formData.lastName.trim()) {
      nextErrors.lastName = 'Please enter your last name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (for example, name@example.com).';
    }
    if (!formData.role) {
      nextErrors.role = 'Please select which option best describes you.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Please write a short message before sending.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a bit more detail (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(false);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        role: '',
        message: '',
      });
      setErrors({});
    }, 700);
  };

  return (
    <section className="py-16 bg-[var(--bg)]">
      <Container>
        <FadeUp>
          <SectionHeading
            as="h1"
            eyebrow="Let's connect"
            title="Contact me!"
          />
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Intro Copy & Direct Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <FadeUp>
              <div className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text)] leading-snug">
                  Have any questions? Fill out the form and I&apos;ll get you a
                  response soon!
                </h2>
                <p className="text-base text-[var(--muted)] leading-relaxed">
                  Feel free to ask / inquire about anything (projects,
                  internships, competitive programming, tech stack, etc.). Hoping
                  to be a resource and be of help in your journey in any way
                  possible.
                </p>
                <p className="text-base text-[var(--muted)] leading-relaxed">
                  Similarly, please use this form or email directly if your
                  message regards a recruitment or project opportunity.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={80}>
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-200 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--accent)] shrink-0">
                    <MailIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[var(--accent)] mb-0.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="block text-base font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200 break-all"
                    >
                      {EMAIL_ADDRESS}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="mt-2.5 inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-medium bg-[var(--surface-alt)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <CheckIcon className="w-4 h-4 mr-1.5 text-emerald-600 dark:text-emerald-400" />
                          Copied email
                        </>
                      ) : (
                        <>
                          <CopyIcon className="w-4 h-4 mr-1.5" />
                          Copy email
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {SHOW_PHONE && (
                  <div className="flex items-start gap-3.5 pt-4 border-t border-[var(--border)]">
                    <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--accent)] shrink-0">
                      <PhoneIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[var(--accent)] mb-0.5">
                        Phone
                      </p>
                      <a
                        href="tel:+919712051337"
                        className="text-base font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200"
                      >
                        +91 9712051337
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3.5 pt-4 border-t border-[var(--border)]">
                  <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--accent)] shrink-0">
                    <MapPinIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[var(--accent)] mb-0.5">
                      Location
                    </p>
                    <p className="text-base font-semibold text-[var(--text)]">
                      PDEU, Gandhinagar, Gujarat
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <FadeUp delay={120}>
              <form
                noValidate
                onSubmit={handleSubmit}
                className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-200 space-y-5"
              >
                {submitted && (
                  <div
                    role="status"
                    className="flex items-center gap-2.5 p-4 rounded-xl bg-[var(--surface-alt)] border border-[var(--accent)] text-[var(--text)] text-sm font-medium"
                  >
                    <CheckIcon className="w-4 h-4 text-[var(--accent)] shrink-0" />
                    <span>
                      Thank you! Your message has been sent successfully.
                    </span>
                  </div>
                )}

                {/* First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="block text-sm font-medium text-[var(--text)] mb-1.5"
                    >
                      First name <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="contact-first-name"
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => updateField('firstName', e.target.value)}
                      placeholder="First Name"
                      aria-invalid={Boolean(errors.firstName)}
                      className={`w-full min-h-[44px] rounded-xl px-4 py-2.5 text-base bg-[var(--bg)] text-[var(--text)] border transition-colors duration-200 placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 ${
                        errors.firstName
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-[var(--border)] focus:border-[var(--accent)]'
                      }`}
                    />
                    {errors.firstName && (
                      <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400 flex items-center gap-1.5">
                        <AlertCircleIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.firstName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="block text-sm font-medium text-[var(--text)] mb-1.5"
                    >
                      Last name <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="contact-last-name"
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => updateField('lastName', e.target.value)}
                      placeholder="Last Name"
                      aria-invalid={Boolean(errors.lastName)}
                      className={`w-full min-h-[44px] rounded-xl px-4 py-2.5 text-base bg-[var(--bg)] text-[var(--text)] border transition-colors duration-200 placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 ${
                        errors.lastName
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-[var(--border)] focus:border-[var(--accent)]'
                      }`}
                    />
                    {errors.lastName && (
                      <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400 flex items-center gap-1.5">
                        <AlertCircleIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.lastName}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--text)] mb-1.5"
                  >
                    Email <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="john@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full min-h-[44px] rounded-xl px-4 py-2.5 text-base bg-[var(--bg)] text-[var(--text)] border transition-colors duration-200 placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 ${
                      errors.email
                        ? 'border-red-600 dark:border-red-400'
                        : 'border-[var(--border)] focus:border-[var(--accent)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400 flex items-center gap-1.5">
                      <AlertCircleIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Which are you? — No default selection */}
                <div>
                  <span className="block text-sm font-medium text-[var(--text)] mb-2">
                    Which are you? <span className="text-[var(--accent)]">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Which are you?">
                    {ROLE_OPTIONS.map((option) => {
                      const selected = formData.role === option;
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-2.5 min-h-[44px] px-4 py-2.5 rounded-xl border cursor-pointer transition-all duration-200 text-sm font-medium ${
                            selected
                              ? 'bg-[var(--surface-alt)] border-[var(--accent)] text-[var(--text)] font-semibold shadow-sm'
                              : 'bg-[var(--bg)] border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)]/60 hover:text-[var(--text)]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="role"
                            value={option}
                            checked={selected}
                            onChange={() => updateField('role', option)}
                            className="accent-[var(--accent)] w-4 h-4"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.role && (
                    <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400 flex items-center gap-1.5">
                      <AlertCircleIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.role}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[var(--text)] mb-1.5"
                  >
                    Message <span className="text-[var(--accent)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    value={formData.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-xl px-4 py-3 text-base bg-[var(--bg)] text-[var(--text)] border transition-colors duration-200 placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 ${
                      errors.message
                        ? 'border-red-600 dark:border-red-400'
                        : 'border-[var(--border)] focus:border-[var(--accent)]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400 flex items-center gap-1.5">
                      <AlertCircleIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl text-sm font-semibold bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 disabled:opacity-60 transition-all duration-200 shadow-sm cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <LoaderIcon className="w-4 h-4 mr-2" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <SendIcon className="w-4 h-4 ml-2" />
                    </>
                  )}
                </button>
              </form>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactPage;
