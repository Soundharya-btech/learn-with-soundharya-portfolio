import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/contentData';
import { Modal } from './ui/Modal';
import { Reveal, SectionHeader } from './ui/Reveal';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const visiblePosts = showAll ? BLOG_POSTS : BLOG_POSTS.slice(0, 6);

  return (
    <section id="insights" className="py-20 lg:py-28 bg-[#F8FAFC] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Digital Marketing Insights"
            title="Ideas That Help Your Business Grow."
            subtitle="Practical guides and actionable frameworks covering Instagram growth, Meta Ads, branding, content consistency, and online lead generation."
          />
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visiblePosts.map((post, idx) => (
            <Reveal key={post.id} delay={(idx % 3) * 60}>
              <article className="group h-full flex flex-col rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300">
                {/* Editorial Cover Banner */}
                <div className="relative h-44 bg-gradient-to-br from-[#0A1628] via-[#13294B] to-[#2563EB] p-6 flex flex-col justify-between overflow-hidden">
                  <div className="absolute inset-0 bg-grid-navy opacity-50 pointer-events-none" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[11px] font-semibold text-blue-100">
                      {post.category}
                    </span>
                    <BookOpen className="w-4 h-4 text-blue-200/80" />
                  </div>
                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 text-xs text-blue-100/90">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-lg font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {post.shortDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center justify-between text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Toggle Remaining Articles */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-[#2563EB] text-[#0A1628] hover:text-[#2563EB] font-semibold text-sm shadow-sm transition-all cursor-pointer"
          >
            {showAll ? 'Show Fewer Articles' : `Explore All ${BLOG_POSTS.length} Growth Articles`}
          </button>
        </div>
      </div>

      {/* Article Reader Modal */}
      <Modal
        isOpen={Boolean(selectedPost)}
        onClose={() => setSelectedPost(null)}
        subtitle={selectedPost ? `${selectedPost.category} • ${selectedPost.readTime}` : ''}
        title={selectedPost?.title || ''}
      >
        {selectedPost && (
          <div className="space-y-6">
            <p className="text-base text-slate-700 leading-relaxed">
              {selectedPost.shortDescription}
            </p>

            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#2563EB] mb-3">
                Key Actionable Takeaways
              </h4>
              <div className="space-y-3">
                {selectedPost.takeaways.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-700 leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-medium text-[#0A1628]">
                Want help applying these strategies to your business?
              </p>
              <a
                href="#contact"
                onClick={() => setSelectedPost(null)}
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors shrink-0"
              >
                Book a Consultation
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
