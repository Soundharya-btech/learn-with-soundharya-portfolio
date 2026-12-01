import React from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Instagram,
  Layers,
  Megaphone,
  Palette,
  Search,
  Sparkles,
  Target,
  Video,
} from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#071226] text-white pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Ambient Background Layers */}
      <div className="absolute inset-0 bg-grid-navy opacity-75 pointer-events-none" />
      <div
        className="absolute -top-40 -right-32 w-[620px] h-[620px] rounded-full bg-radial from-[#2563EB]/30 via-[#1D4ED8]/10 to-transparent blur-3xl pointer-events-none"
      />
      <div
        className="absolute -bottom-48 -left-24 w-[520px] h-[520px] rounded-full bg-radial from-[#3B82F6]/20 via-transparent to-transparent blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-200 text-xs sm:text-sm font-semibold tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#60A5FA]" />
              </span>
              Digital Marketing &amp; Creative Growth Partner
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.09] tracking-tight text-white">
                Let&apos;s Turn Your Business Into a{' '}
                <span className="bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-white bg-clip-text text-transparent">
                  Brand People Remember.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Strategic digital marketing, creative branding, and powerful content designed to
                help your business reach more people, attract customers, and grow online.
              </p>
            </div>

            {/* Secondary Brand Message Line */}
            <div className="flex items-center gap-3 py-3 px-4 rounded-2xl bg-white/[0.04] border border-white/10 max-w-xl">
              <Sparkles className="w-5 h-5 text-[#60A5FA] shrink-0" />
              <p className="text-sm text-blue-100/90 font-medium">
                Helping Businesses Grow, Connect &amp; Stand Out Online — built for small
                businesses, startups, boutiques &amp; personal brands.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-base shadow-xl shadow-blue-600/30 hover:-translate-y-0.5 transition-all duration-200"
              >
                Explore My Services
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base backdrop-blur-sm hover:-translate-y-0.5 transition-all duration-200"
              >
                Let&apos;s Work Together
              </a>
            </div>

            {/* Clean Capability Pills */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#60A5FA]" />
                Meta &amp; Google Ads
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#60A5FA]" />
                Instagram Growth &amp; Reels
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#60A5FA]" />
                Branding &amp; Content Strategy
              </span>
            </div>
          </div>

          {/* Right Creative Dashboard Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main Dashboard Card */}
              <div className="relative rounded-3xl bg-gradient-to-b from-[#0F2342]/95 to-[#0A1628]/95 border border-white/15 p-6 sm:p-7 shadow-[0_30px_80px_rgba(3,10,25,0.65)] backdrop-blur-xl">
                {/* Window Header */}
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600/70" />
                    <span className="ml-2 text-xs font-medium text-slate-300">
                      Growth Strategy Studio
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/25">
                    Strategy + Creative
                  </span>
                </div>

                {/* Channel Architecture Grid */}
                <div className="grid grid-cols-2 gap-3.5 mt-5">
                  <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 hover:border-blue-400/40 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <span className="p-2 rounded-lg bg-[#2563EB]/25 text-[#60A5FA]">
                        <Megaphone className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-medium text-blue-300">Paid Reach</span>
                    </div>
                    <p className="font-display font-semibold text-sm text-white">
                      Meta &amp; Google Ads
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Targeted funnels &amp; lead capture
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 hover:border-blue-400/40 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <span className="p-2 rounded-lg bg-[#2563EB]/25 text-[#60A5FA]">
                        <Instagram className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-medium text-blue-300">Organic</span>
                    </div>
                    <p className="font-display font-semibold text-sm text-white">
                      Instagram Growth
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Profile audit, Reels &amp; strategy
                    </p>
                  </div>
                </div>

                {/* Growth Pillars Bar Visualization (Qualitative, zero fake stats) */}
                <div className="mt-4 rounded-2xl bg-[#071226]/90 border border-white/10 p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-[#60A5FA]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Digital Growth Blueprint
                      </span>
                    </div>
                    <span className="text-[11px] text-blue-300 font-medium">Full-Funnel Focus</span>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: 'Brand Clarity & Identity', width: 'w-[92%]' },
                      { label: 'Audience-First Content Strategy', width: 'w-[84%]' },
                      { label: 'Paid & Organic Lead Generation', width: 'w-[88%]' },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                          <span>{row.label}</span>
                          <span className="text-[#60A5FA] font-medium">Aligned</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full ${row.width} rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Studio Strip */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Palette className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>Brand Kit</span>
                    <span className="text-slate-600">•</span>
                    <Video className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>Reels Studio</span>
                    <span className="text-slate-600">•</span>
                    <Search className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>SEO Visibility</span>
                  </div>
                  <span className="text-blue-300 font-semibold">Custom Strategy</span>
                </div>
              </div>

              {/* Floating Card Top-Right */}
              <div className="hidden sm:flex items-center gap-3 absolute -top-5 -right-4 rounded-2xl bg-white text-[#0A1628] px-4 py-3 shadow-xl border border-slate-100 animate-float-slow">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Focus
                  </p>
                  <p className="text-xs font-bold text-[#0A1628]">Lead-Ready Campaigns</p>
                </div>
              </div>

              {/* Floating Card Bottom-Left */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 rounded-2xl bg-[#11274C] text-white px-4 py-3 shadow-xl border border-blue-400/30 animate-float-delayed">
                <div className="w-9 h-9 rounded-xl bg-[#2563EB] text-white flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                    Creative Suite
                  </p>
                  <p className="text-xs font-bold text-white">Reels • Posters • Logos</p>
                </div>
              </div>

              {/* Floating Compass Accent */}
              <div className="hidden xl:flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-lg shadow-blue-600/30 absolute top-1/2 -left-6 -translate-y-1/2 animate-float-slow">
                <Compass className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
