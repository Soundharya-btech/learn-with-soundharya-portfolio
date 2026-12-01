import React from 'react';
import { IDEAL_CLIENTS } from '../data/servicesData';
import { DynamicIcon } from './ui/IconMap';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function Clients() {
  return (
    <section id="clients" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Who I Work With"
            title="Helping Businesses of Every Size Grow Online."
            subtitle="Whether you are launching your first online store, growing a boutique brand, or scaling a local business, your digital marketing is tailored to your audience."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {IDEAL_CLIENTS.map((client, idx) => (
            <Reveal key={client.name} delay={(idx % 4) * 50}>
              <div className="group h-full flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-600/5 hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <DynamicIcon name={client.icon} className="w-5 h-5" />
                </div>
                <span className="font-display text-sm sm:text-[15px] font-semibold text-[#0A1628] leading-snug">
                  {client.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
