import React, { useState } from 'react';
import { CheckCircle2, FileText, Layers, Sparkles, Target } from 'lucide-react';
import { CASE_STUDY_TEMPLATES } from '../data/portfolioData';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function CaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CASE_STUDY_TEMPLATES[activeIndex];

  return (
    <section id="case-studies" className="py-20 lg:py-28 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Case Studies"
            title="Strategic Blueprints Built for Real Business Growth"
            subtitle="Structured case study templates showcasing how challenges, creative direction, and campaign execution come together. All outcome fields are marked as editable placeholders."
          />
        </Reveal>

        {/* Category Tabs */}
        <Reveal delay={60}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {CASE_STUDY_TEMPLATES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#0A1628] text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-300 hover:text-[#2563EB]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Case Study Board */}
        <Reveal delay={100}>
          <div className="mt-10 rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_55px_rgba(10,22,40,0.06)] overflow-hidden">
            {/* Top Header Band */}
            <div className="bg-gradient-to-r from-[#0A1628] via-[#0F2342] to-[#17335E] px-6 py-7 sm:px-10 text-white">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-2.5">
                    <FileText className="w-3.5 h-3.5" />
                    Editable Case Study Template
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {current.clientName}
                  </h3>
                  <p className="text-sm text-blue-200/90 mt-1">
                    Business Category: {current.businessCategory}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {current.servicesProvided.map((svc) => (
                    <span
                      key={svc}
                      className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-medium text-white"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Structured Grid Content */}
            <div className="p-6 sm:p-10 grid md:grid-cols-2 gap-6 lg:gap-8">
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                    <Target className="w-4 h-4" />
                    Project Objective
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {current.projectObjective}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Challenge
                  </p>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {current.challenge}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                    <Layers className="w-4 h-4" />
                    Strategy
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {current.strategy}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                    <Sparkles className="w-4 h-4" />
                    Creative Approach
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {current.creativeApproach}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Campaign Execution
                  </p>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {current.campaignExecution}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-blue-50/70 border border-dashed border-blue-300">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Results (Editable Placeholder)
                  </div>
                  <p className="text-sm sm:text-base text-[#0A1628] leading-relaxed font-medium">
                    {current.resultsPlaceholder}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
