import React from 'react';
import { Award, Compass, HeartHandshake, Layers, Sparkles, Target, User } from 'lucide-react';
import { Reveal, SectionHeader } from './ui/Reveal';

const APPROACH_PILLARS = [
  {
    title: 'Creativity',
    desc: 'Distinctive brand visuals, reels, and storytelling crafted to stand out.',
    icon: Sparkles,
  },
  {
    title: 'Strategy',
    desc: 'Every campaign, post, and ad follows a purposeful growth roadmap.',
    icon: Compass,
  },
  {
    title: 'Consistency',
    desc: 'Structured execution that builds brand recall and audience trust over time.',
    icon: Layers,
  },
  {
    title: 'Audience Understanding',
    desc: 'Messaging shaped around what your ideal customers genuinely care about.',
    icon: HeartHandshake,
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Visual Column — Profile Placeholder & Brand Card */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative">
                {/* Decorative frame accent */}
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-100 via-slate-100 to-blue-50 -z-10" />

                <div className="rounded-3xl bg-gradient-to-br from-[#0A1628] via-[#0F2342] to-[#17335E] p-6 sm:p-8 text-white shadow-2xl border border-slate-200/20">
                  {/* Profile Image Placeholder Container */}
                  <div className="relative aspect-[4/4.4] rounded-2xl bg-gradient-to-b from-white/10 to-white/[0.03] border border-white/15 overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                    <div className="absolute inset-0 bg-grid-navy opacity-40 pointer-events-none" />
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2563EB] to-[#60A5FA] flex items-center justify-center shadow-lg shadow-blue-600/30 mb-4 ring-4 ring-white/15">
                        <User className="w-11 h-11 text-white" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-2">
                        Profile Image Placeholder
                      </span>
                      <p className="font-display text-xl font-bold text-white">Soundharya</p>
                      <p className="text-sm text-blue-200/80 mt-1">
                        Founder, Learn with Soundharya
                      </p>
                      <p className="text-xs text-slate-300/75 mt-3 max-w-xs">
                        Replace this frame with your professional headshot or studio portrait.
                      </p>
                    </div>
                  </div>

                  {/* Bottom Editorial Tag */}
                  <div className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-blue-300 font-semibold">
                        Core Positioning
                      </p>
                      <p className="text-sm font-medium text-white mt-0.5">
                        Creativity + Strategy + Branding + Growth
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#60A5FA] shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <SectionHeader
                align="left"
                eyebrow="About Soundharya"
                title="Meet the Person Behind Your Digital Growth."
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
                <p>
                  Hi, I&apos;m <strong className="text-[#0A1628] font-semibold">Soundharya</strong>{' '}
                  — a digital marketing professional passionate about helping businesses build their
                  online presence and grow digitally.
                </p>
                <p>
                  I work with businesses to improve their branding, reach the right audience, create
                  engaging content, and turn their online presence into meaningful business
                  opportunities.
                </p>
                <p>
                  My approach combines creativity, strategy, consistency, and audience
                  understanding.
                </p>
              </div>
            </Reveal>

            {/* Approach Grid */}
            <Reveal delay={140}>
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#2563EB] mb-4">
                  My Approach
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {APPROACH_PILLARS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-blue-300 hover:bg-white hover:shadow-md transition-all duration-200"
                      >
                        <div className="flex items-start gap-3.5">
                          <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-display font-bold text-[#0A1628] text-sm sm:text-base">
                              {item.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Mission Highlight */}
            <Reveal delay={200}>
              <div className="relative rounded-2xl bg-gradient-to-r from-[#0A1628] to-[#17335E] p-6 sm:p-7 text-white shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#2563EB] flex items-center justify-center shrink-0 shadow-md shadow-blue-600/30">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-300 mb-1.5">
                      My Mission
                    </p>
                    <p className="font-display text-base sm:text-lg font-semibold leading-relaxed text-white">
                      “My mission is to help small businesses and entrepreneurs grow confidently in
                      the digital world through creative, strategic, and result-oriented marketing.”
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
