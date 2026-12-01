import React from 'react';
import { Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/contentData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: CONTACT_DETAILS.instagramHref, icon: Instagram },
  { label: 'LinkedIn', href: CONTACT_DETAILS.linkedinHref, icon: Linkedin },
  { label: 'Facebook', href: CONTACT_DETAILS.facebookHref, icon: Facebook },
  { label: 'WhatsApp', href: CONTACT_DETAILS.whatsappHref, icon: MessageCircle },
];

export default function Footer() {
  return (
    <footer className="bg-[#050E1E] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid md:grid-cols-12 gap-10 items-start pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] flex items-center justify-center font-display font-bold text-white shadow-md">
                LS
              </div>
              <span className="font-display text-xl font-bold text-white">
                Learn with Soundharya
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Helping businesses grow through digital marketing, creativity, and strategy.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300 mb-4">
              Quick Links
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-white hover:translate-x-0.5 inline-block transition-all"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300 mb-4">
              Connect
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-white/[0.07] hover:bg-[#2563EB] border border-white/10 hover:border-[#2563EB] text-slate-200 hover:text-white flex items-center justify-center transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <p>© 2026 Learn with Soundharya. All rights reserved.</p>
          <p className="text-slate-500">Digital Marketing • Branding • Creative Growth</p>
        </div>
      </div>
    </footer>
  );
}
