import React from 'react';
import { WHY_WORK_WITH_ME } from '../data/servicesData';
import { DynamicIcon } from './ui/IconMap';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function WhyWorkWithMe() {
  return (
    <section className="py-20 lg:py-28 bg-[#071226] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-navy opacity-60 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#2563EB]/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            dark
            eyebrow="Why Work With Me"
            title="More Than Marketing. A Growth Strategy."
            subtitle="Partnering with Learn with Soundharya means getting thoughtful creative direction backed by clear strategy and transparent collaboration."
          />
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_WORK_WITH_ME.map((item, idx) => (
            <Reveal key={item.title} delay={(idx % 4) * 60}>
              <div className="group h-full rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-blue-400/40 p-6 transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#2563EB]/20 border border-blue-400/25 text-[#60A5FA] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center mb-5 transition-colors duration-300">
                  <DynamicIcon name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
