import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { CONTACT_DETAILS, CONTACT_SERVICE_OPTIONS } from '../data/contentData';
import { Reveal, SectionHeader } from './ui/Reveal';

const INITIAL_FORM = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

export default function Contact({ preselectedService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success

  useEffect(() => {
    if (preselectedService) {
      const matched = CONTACT_SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === preselectedService.toLowerCase()
      );
      setForm((prev) => ({
        ...prev,
        service: matched || 'Other',
      }));
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service) nextErrors.service = 'Please select a service.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 650);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStatus('idle');
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F8FAFC] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Get In Touch"
            title="Ready to Grow Your Business?"
            subtitle="Let's discuss your business goals and create a digital strategy that helps your brand stand out."
          />
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <Reveal>
              <div className="rounded-3xl bg-gradient-to-br from-[#071226] via-[#0F2342] to-[#17335E] p-7 sm:p-8 text-white shadow-xl">
                <h3 className="font-display text-2xl font-bold text-white">
                  Direct Contact Channels
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  Choose whichever channel feels easiest for you — or fill out the project form to
                  share your goals in detail.
                </p>

                <div className="mt-7 space-y-4">
                  {/* WhatsApp */}
                  <a
                    href={CONTACT_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-blue-400/40 transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-white">WhatsApp</p>
                        <p className="text-xs text-blue-200/85">
                          {CONTACT_DETAILS.whatsappDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                  </a>

                  {/* Instagram */}
                  <a
                    href={CONTACT_DETAILS.instagramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-blue-400/40 transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                        <Instagram className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-white">Instagram</p>
                        <p className="text-xs text-blue-200/85">
                          {CONTACT_DETAILS.instagramHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                  </a>

                  {/* Email */}
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-blue-400/40 transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-white">Email</p>
                        <p className="text-xs text-blue-200/85">{CONTACT_DETAILS.email}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                  </a>
                </div>

                <p className="mt-6 pt-5 border-t border-white/10 text-xs text-slate-300/80">
                  Update your WhatsApp link, Instagram URL, and email in{' '}
                  <code className="text-blue-200">src/data/contentData.js</code>.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Project Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-9 shadow-[0_18px_45px_rgba(10,22,40,0.05)]">
                {status === 'success' ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#0A1628]">
                      Thank You, {form.name}!
                    </h3>
                    <p className="text-slate-600 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
                      Your inquiry regarding{' '}
                      <strong className="text-[#0A1628]">{form.service}</strong> has been prepared.
                      Connect this form to your preferred email or CRM endpoint to receive instant
                      submissions live.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#0A1628] mb-1.5"
                        >
                          Name <span className="text-[#2563EB]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={handleChange('name')}
                          placeholder="Your full name"
                          className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border text-sm text-[#0A1628] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all ${
                            errors.name ? 'border-red-400' : 'border-slate-200 focus:border-[#2563EB]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-business"
                          className="block text-sm font-semibold text-[#0A1628] mb-1.5"
                        >
                          Business Name
                        </label>
                        <input
                          id="contact-business"
                          type="text"
                          value={form.businessName}
                          onChange={handleChange('businessName')}
                          placeholder="Your brand or business name"
                          className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:border-[#2563EB] text-sm text-[#0A1628] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#0A1628] mb-1.5"
                        >
                          Email <span className="text-[#2563EB]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={handleChange('email')}
                          placeholder="you@yourbusiness.com"
                          className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border text-sm text-[#0A1628] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all ${
                            errors.email
                              ? 'border-red-400'
                              : 'border-slate-200 focus:border-[#2563EB]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-[#0A1628] mb-1.5"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange('phone')}
                          placeholder="Your phone / WhatsApp number"
                          className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:border-[#2563EB] text-sm text-[#0A1628] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-[#0A1628] mb-1.5"
                      >
                        Service Interested In <span className="text-[#2563EB]">*</span>
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={handleChange('service')}
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border text-sm text-[#0A1628] focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all ${
                          errors.service
                            ? 'border-red-400'
                            : 'border-slate-200 focus:border-[#2563EB]'
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {CONTACT_SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.service}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#0A1628] mb-1.5"
                      >
                        Message <span className="text-[#2563EB]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange('message')}
                        placeholder="Tell me about your business, goals, and what you would like help with..."
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border text-sm text-[#0A1628] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all resize-y ${
                          errors.message
                            ? 'border-red-400'
                            : 'border-slate-200 focus:border-[#2563EB]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 text-white font-semibold text-base shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Let&apos;s Discuss Your Project
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
