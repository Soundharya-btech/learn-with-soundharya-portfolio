import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/servicesData';
import { DynamicIcon } from './ui/IconMap';
import { Modal } from './ui/Modal';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function Services({ onSelectServiceForContact }) {
  const [activeService, setActiveService] = useState(null);

  const handleInquire = (serviceName) => {
    setActiveService(null);
    if (onSelectServiceForContact) {
      onSelectServiceForContact(serviceName);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F8FAFC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Services & Expertise"
            title="Full-Spectrum Digital Marketing & Creative Growth Services"
            subtitle="Everything your business needs to build authority, connect with ideal customers, and grow sustainably online."
          />
        </Reveal>

        {/* 12 Service Cards */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={(idx % 3) * 60}>
              <article className="group h-full flex flex-col rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-[0_4px_20px_rgba(10,22,40,0.03)] hover:shadow-[0_18px_40px_rgba(37,99,235,0.10)] hover:border-blue-300 hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                    <DynamicIcon name={service.icon} className="w-6 h-6" />
                  </div>
                  <span className="font-display text-xs font-bold tracking-[0.16em] text-slate-400 group-hover:text-[#2563EB] transition-colors">
                    SERVICE {service.number}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors">
                  {service.name}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {service.shortDescription}
                </p>

                {/* Preview tags (first 3 deliverables) */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-[#F1F5F9] text-slate-700 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                  {service.deliverables.length > 3 && (
                    <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#2563EB] text-xs font-semibold">
                      +{service.deliverables.length - 3} more
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer group/btn"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <Modal
        isOpen={Boolean(activeService)}
        onClose={() => setActiveService(null)}
        subtitle={activeService ? `Service ${activeService.number}` : ''}
        title={activeService?.name || ''}
      >
        {activeService && (
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
              <div className="w-11 h-11 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                <DynamicIcon name={activeService.icon} className="w-5 h-5" />
              </div>
              <p className="text-sm sm:text-base text-[#0A1628] leading-relaxed font-medium">
                {activeService.shortDescription}
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
                What&apos;s Included
              </h4>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {activeService.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span className="text-sm font-medium text-[#0A1628]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                Best Suited For
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">{activeService.idealFor}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleInquire(activeService.name)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition-colors cursor-pointer"
              >
                Discuss {activeService.name}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
