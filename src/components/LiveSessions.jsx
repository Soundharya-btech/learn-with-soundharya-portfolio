import React from 'react';
import { ArrowRight, CalendarDays, CheckCircle2, GraduationCap, Link2, Sparkles, Video } from 'lucide-react';
import { LIVE_SESSION_TOPICS, UPCOMING_LIVE_SESSION } from '../data/contentData';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function LiveSessions({ onSelectTraining }) {
  const handleJoinClick = () => {
    if (onSelectTraining) {
      onSelectTraining('Live Training');
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="live-sessions"
      className="py-20 lg:py-28 bg-gradient-to-br from-[#071226] via-[#0B1B36] to-[#17335E] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-navy opacity-60 pointer-events-none" />
      <div className="absolute -bottom-32 -right-24 w-[480px] h-[480px] rounded-full bg-[#2563EB]/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-7">
            <Reveal>
              <SectionHeader
                dark
                align="left"
                eyebrow="Live Training & Workshops"
                title="Learn Digital Marketing. Grow Your Business."
                subtitle="Join practical live sessions designed for small business owners and entrepreneurs who want to understand social media marketing, Instagram growth, advertising, branding, and online business growth."
              />
            </Reveal>

            <Reveal delay={80}>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-300 mb-3.5">
                  Training Topics Covered
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {LIVE_SESSION_TOPICS.map((topic) => (
                    <span
                      key={topic}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm font-medium text-white"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#60A5FA]" />
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleJoinClick}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-base shadow-xl shadow-blue-600/30 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <GraduationCap className="w-5 h-5" />
                  Join a Live Session
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Editable Upcoming Session Card */}
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="rounded-3xl bg-white text-[#0A1628] p-6 sm:p-8 shadow-2xl border border-slate-200">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    {UPCOMING_LIVE_SESSION.statusLabel}
                  </span>
                  <Video className="w-5 h-5 text-[#2563EB]" />
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Upcoming Session
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0A1628] mt-1">
                      {UPCOMING_LIVE_SESSION.sessionTitle}
                    </h3>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-300 space-y-3">
                    <div className="flex items-start gap-3">
                      <CalendarDays className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Date
                        </p>
                        <p className="text-sm font-medium text-[#0A1628]">
                          {UPCOMING_LIVE_SESSION.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Topic
                        </p>
                        <p className="text-sm font-medium text-[#0A1628]">
                          {UPCOMING_LIVE_SESSION.topic}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Link2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Registration Link
                        </p>
                        <button
                          type="button"
                          onClick={handleJoinClick}
                          className="text-sm font-semibold text-[#2563EB] hover:underline cursor-pointer text-left"
                        >
                          [Editable Registration Link — Click to Request Invite]
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    {UPCOMING_LIVE_SESSION.note}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
