import React from 'react';
import { MessageSquareQuote, User } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '../data/contentData';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Client Testimonials"
            title="Trusted Partnerships &amp; Client Feedback"
            subtitle="Dedicated testimonial slots ready for verified client feedback. Placeholder cards below are clearly marked and contain no fabricated reviews."
          />
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-7">
          {TESTIMONIAL_PLACEHOLDERS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 80}>
              <article className="h-full flex flex-col justify-between rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-300 hover:border-blue-400 p-7 transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                      <MessageSquareQuote className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-[11px] font-semibold">
                      Editable Placeholder
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                    “{item.reviewText}”
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0A1628]">
                        {item.customerName}
                      </p>
                      <p className="text-xs text-slate-500">{item.businessName}</p>
                    </div>
                  </div>
                  <div className="mt-3 inline-flex px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-[#2563EB]">
                    Service: {item.serviceProvided}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
