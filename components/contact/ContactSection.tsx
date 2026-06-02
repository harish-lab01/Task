'use client';

import { useState, FormEvent } from 'react';
import { Send, CheckCircle, MapPin, Mail, Phone, GitFork, AtSign, Link, Globe } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const socialLinks = [
  { label: 'GitHub', href: '#', icon: GitFork },
  { label: 'Twitter', href: '#', icon: AtSign },
  { label: 'LinkedIn', href: '#', icon: Link },
  { label: 'Instagram', href: '#', icon: Globe },
];

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    else if (!validateEmail(formData.email)) newErrors.email = 'Please enter a valid email address.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters.';
    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  return (
    <section
      id="contact"
      className="py-28 bg-light-bg dark:bg-dark-bg relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(108,58,232,0.08) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="text-center mb-4">
          <span className="text-xs font-heading font-semibold tracking-[0.25em] uppercase text-brand-primary">
            Contact Us
          </span>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mt-8">

          {/* Left col — info */}
          <div>
            <h2
              className="font-heading font-extrabold dark:text-white text-gray-900 mb-6 leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
            >
              Let&apos;s Build Something{' '}
              <span className="gradient-text-static">Amazing Together</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 font-body leading-relaxed mb-10 text-lg">
              Have a project in mind? We&apos;d love to hear about it. Drop us a message and we&apos;ll get back to you within 24 hours.
            </p>

            {/* Info rows */}
            <div className="flex flex-col gap-5 mb-10">
              {[
                { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
                { icon: Mail, label: 'Email', value: 'hello@pixelforge.co' },
                { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-brand-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-heading font-semibold uppercase tracking-wider text-brand-primary mb-0.5">{label}</p>
                    <p className="dark:text-gray-200 text-gray-700 font-body">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border dark:border-white/20 border-gray-200 flex items-center justify-center
                    dark:text-gray-400 text-gray-500
                    hover:border-brand-primary hover:text-brand-primary hover:scale-110
                    transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Right col — form */}
          <div className="glass-card dark:glass-card glass-card-light rounded-3xl p-8 relative overflow-hidden">
            {/* Subtle inner glow */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />

            {success && (
              <div className="mb-6 flex items-start gap-3 p-4 rounded-2xl
                bg-green-500/10 border border-green-500/20 backdrop-blur-sm
                dark:text-green-400 text-green-600">
                <CheckCircle size={20} className="shrink-0 mt-0.5" />
                <p className="text-sm font-medium font-body">
                  Your message has been sent! We&apos;ll get back to you soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-xs font-heading font-semibold uppercase tracking-widest text-brand-primary mb-2">
                  Name <span className="text-brand-secondary">*</span>
                </label>
                <input
                  id="name" name="name" type="text" required
                  value={formData.name} onChange={handleChange}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 rounded-xl border text-sm font-body
                    dark:bg-white/10 bg-white/70
                    dark:text-gray-100 text-gray-900
                    placeholder-gray-400 dark:placeholder-gray-500
                    outline-none transition-all duration-200
                    focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary
                    ${errors.name ? 'border-red-400' : 'dark:border-white/20 border-gray-200'}`}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs font-heading font-semibold uppercase tracking-widest text-brand-primary mb-2">
                  Email <span className="text-brand-secondary">*</span>
                </label>
                <input
                  id="email" name="email" type="email" required
                  value={formData.email} onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl border text-sm font-body
                    dark:bg-white/10 bg-white/70
                    dark:text-gray-100 text-gray-900
                    placeholder-gray-400 dark:placeholder-gray-500
                    outline-none transition-all duration-200
                    focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary
                    ${errors.email ? 'border-red-400' : 'dark:border-white/20 border-gray-200'}`}
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-heading font-semibold uppercase tracking-widest text-brand-primary mb-2">
                  Message <span className="text-brand-secondary">*</span>
                </label>
                <textarea
                  id="message" name="message" required rows={5}
                  value={formData.message} onChange={handleChange}
                  placeholder="Tell us about your project..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm font-body
                    dark:bg-white/10 bg-white/70
                    dark:text-gray-100 text-gray-900
                    placeholder-gray-400 dark:placeholder-gray-500
                    outline-none transition-all duration-200
                    focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary
                    resize-none
                    ${errors.message ? 'border-red-400' : 'dark:border-white/20 border-gray-200'}`}
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="btn-ripple w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl
                  bg-gradient-to-r from-brand-primary to-brand-secondary
                  text-white font-heading font-semibold text-sm
                  hover:opacity-90 hover:scale-[1.02]
                  disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed
                  transition-all duration-200 shadow-lg shadow-brand-primary/20"
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
