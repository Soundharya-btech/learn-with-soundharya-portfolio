import React, { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { CREATIVE_SHOWCASE_ITEMS, SHOWCASE_FILTERS } from '../data/portfolioData';
import { Modal } from './ui/Modal';
import { ProjectVisual } from './ui/ProjectVisual';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function CreativeShowcase() {
  const [filter, setFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const items = useMemo(() => {
    if (filter === 'All') return CREATIVE_SHOWCASE_ITEMS;
    return CREATIVE_SHOWCASE_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section id="creative-showcase" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="My Creative Work Showcase"
            title="Visual Craft Across Branding, Social Media & Reels"
            subtitle="A curated gallery layout for logo designs, Instagram posts, promotional posters, Reels covers, video edits, and campaign creatives."
          />
        </Reveal>

        {/* Filter Bar */}
        <Reveal delay={60}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {SHOWCASE_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#0A1628] text-white shadow-md'
                      : 'bg-[#F1F5F9] text-slate-700 hover:bg-blue-50 hover:text-[#2563EB]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Masonry-style Responsive Grid */}
        <div className="mt-12 columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="w-full text-left cursor-pointer focus:outline-none"
              >
                <div
                  className={`relative overflow-hidden ${
                    item.aspect === 'tall' ? 'h-64' : 'h-48'
                  }`}
                >
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                    <ProjectVisual theme={item.style} label={item.category} />
                  </div>
                  <div className="absolute inset-0 bg-[#050E1E]/0 group-hover:bg-[#050E1E]/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-[#0A1628] text-xs font-bold shadow-lg">
                      <Maximize2 className="w-3.5 h-3.5 text-[#2563EB]" />
                      Preview Creative
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {item.typeLabel}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#0A1628] mt-1 group-hover:text-[#2563EB] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Creative Preview Modal */}
      <Modal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        subtitle={selectedItem?.typeLabel || ''}
        title={selectedItem?.title || ''}
      >
        {selectedItem && (
          <div className="space-y-5">
            <div className="h-72 rounded-2xl overflow-hidden border border-slate-200">
              <ProjectVisual theme={selectedItem.style} label={selectedItem.category} />
            </div>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {selectedItem.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedItem.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-blue-50 text-[#2563EB] text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
