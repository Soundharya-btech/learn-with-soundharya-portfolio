import React from 'react';
import { useReveal } from '../../utils/useReveal';

export function Reveal({ children, className = '', delay = 0 }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
}) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl';

  return (
    <div className={alignment}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] mb-4 ${
            dark
              ? 'bg-blue-500/15 text-blue-300 border border-blue-400/25'
              : 'bg-blue-50 text-[#2563EB] border border-blue-100'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
          {eyebrow}
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.15] ${
          dark ? 'text-white' : 'text-[#0A1628]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
