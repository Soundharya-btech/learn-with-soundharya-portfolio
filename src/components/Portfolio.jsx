import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Eye, FolderOpen } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { Modal } from './ui/Modal';
import { ProjectVisual } from './ui/ProjectVisual';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewProject, setPreviewProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Portfolio & Work"
            title="Creativity That Speaks. Strategy That Works."
            subtitle="Explore categorized project frameworks and creative concepts across social media, branding, video editing, and paid acquisition. All slots below are structured placeholders ready for your real client work."
          />
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal delay={60}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-600/25'
                      : 'bg-[#F1F5F9] text-slate-700 hover:bg-blue-50 hover:text-[#2563EB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Portfolio Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 3) * 60}>
              <article className="group h-full flex flex-col rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-[0_4px_20px_rgba(10,22,40,0.04)] hover:shadow-[0_20px_45px_rgba(15,35,66,0.12)] hover:border-blue-300 transition-all duration-300">
                {/* Thumbnail Mockup */}
                <div className="relative h-56 overflow-hidden">
                  <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                    <ProjectVisual
                      theme={project.visualTheme}
                      accent={project.accent}
                      label={project.labelType}
                    />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {project.briefDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.deliverables.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-xs font-medium text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1628] hover:text-[#2563EB] transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-[#2563EB]" />
                      View Project
                    </button>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Easy Update Guidance Banner */}
        <Reveal delay={100}>
          <div className="mt-10 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-300 px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <FolderOpen className="w-5 h-5 text-[#2563EB] shrink-0" />
              <span>
                <strong className="text-[#0A1628]">Portfolio Ready to Customize:</strong> Replace
                any placeholder card with your real client screenshots, Reels links, or campaign
                assets anytime.
              </span>
            </div>
            <a
              href="#contact"
              className="text-sm font-semibold text-[#2563EB] hover:underline shrink-0"
            >
              Request Custom Samples →
            </a>
          </div>
        </Reveal>
      </div>

      {/* Project Preview Modal */}
      <Modal
        isOpen={Boolean(previewProject)}
        onClose={() => setPreviewProject(null)}
        subtitle={
          previewProject ? `${previewProject.category} • ${previewProject.labelType}` : ''
        }
        title={previewProject?.title || ''}
      >
        {previewProject && (
          <div className="space-y-6">
            <div className="h-64 rounded-2xl overflow-hidden border border-slate-200">
              <ProjectVisual
                theme={previewProject.visualTheme}
                accent={previewProject.accent}
                label={previewProject.labelType}
              />
            </div>

            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">
                Project Overview
              </h4>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {previewProject.briefDescription}
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Scope &amp; Deliverables
              </h4>
              <div className="flex flex-wrap gap-2">
                {previewProject.deliverables.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl bg-blue-50 text-[#2563EB] text-xs font-semibold"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-slate-600">
              <strong className="text-[#0A1628]">Editable Placeholder Note: </strong>
              {previewProject.notes}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
