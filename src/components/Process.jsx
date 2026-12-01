import React from 'react';
import { PROCESS_STEPS } from '../data/contentData';
import { DynamicIcon } from './ui/IconMap';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function Process() {
  return (
    <section
      id="process"
      className="py-20 lg:py-28 bg-gradient-to-b from-[#071226] to-[#0B1B36] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-navy opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            dark
            eyebrow="My Work Process"
            title="From Idea to Growth — My Process."
            subtitle="A clear, structured 6-step workflow that takes your brand from initial clarity to consistent online visibility and growth."
          />
        </Reveal>

        {/* 6-Step Connected Timeline Grid */}
        <div className="mt-16 relative">
          {/* Desktop horizontal connector line */}
          <div
            className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-px bg-gradient-to-r from-blue-500/20 via-[#3B82F6] to-blue-500/20 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={(idx % 3) * 70}>
                <div className="group relative h-full rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-blue-400/50 p-6 sm:p-7 transition-all duration-300">
                  <div className="flex items-center justify-between mb-6">
                    <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-[#2563EB] text-white shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform">
                      <DynamicIcon name={item.icon} className="w-5 h-5" />
                    </div>
                    <span className="font-display text-sm font-bold tracking-[0.18em] text-blue-300/90 bg-blue-500/15 px-3 py-1 rounded-full border border-blue-400/25">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-2.5 group-hover:text-[#60A5FA] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
