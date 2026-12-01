import React from 'react';
import {
  Calendar,
  Clapperboard,
  Instagram,
  LayoutGrid,
  Megaphone,
  Palette,
  Play,
  Search,
  Sparkles,
} from 'lucide-react';

/**
 * Renders clean, agency-style visual mockup previews for placeholder portfolio
 * and creative showcase cards without relying on external stock image URLs.
 */
export function ProjectVisual({ theme, accent = 'from-[#0F2342] via-[#17335E] to-[#2563EB]', label }) {
  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${accent} p-5 flex flex-col justify-between overflow-hidden text-white select-none`}
    >
      <div className="absolute inset-0 bg-grid-navy opacity-45 pointer-events-none" />
      <div className="relative z-10 flex items-center justify-between">
        <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[11px] font-semibold tracking-wide text-blue-100">
          {label}
        </span>
        <Sparkles className="w-4 h-4 text-blue-200/80" />
      </div>

      {/* Theme-specific miniature editorial UI */}
      <div className="relative z-10 my-auto py-3">
        {(theme === 'editorial-grid' || theme === 'carousel') && (
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="aspect-[4/5] rounded-xl bg-white/12 border border-white/20 p-2 flex flex-col justify-between"
              >
                <Instagram className="w-3.5 h-3.5 text-blue-200" />
                <div className="space-y-1">
                  <div className="h-1.5 w-4/5 rounded bg-white/50" />
                  <div className="h-1.5 w-1/2 rounded bg-blue-300/60" />
                </div>
              </div>
            ))}
          </div>
        )}

        {(theme === 'brand-board' || theme === 'logo' || theme === 'guidelines') && (
          <div className="rounded-xl bg-white/10 border border-white/20 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white text-[#0A1628] font-display font-extrabold flex items-center justify-center text-sm shadow">
                  B
                </div>
                <div>
                  <div className="h-2 w-20 rounded bg-white/80" />
                  <div className="h-1.5 w-14 rounded bg-blue-200/60 mt-1.5" />
                </div>
              </div>
              <Palette className="w-4 h-4 text-blue-200" />
            </div>
            <div className="flex gap-2">
              <span className="h-4 flex-1 rounded bg-[#0A1628] border border-white/20" />
              <span className="h-4 flex-1 rounded bg-[#2563EB]" />
              <span className="h-4 flex-1 rounded bg-[#93C5FD]" />
              <span className="h-4 flex-1 rounded bg-white" />
            </div>
          </div>
        )}

        {(theme === 'reels-timeline' || theme === 'video' || theme === 'reels-cover') && (
          <div className="flex items-center gap-3">
            <div className="w-20 aspect-[9/14] rounded-xl bg-white/12 border border-white/25 flex flex-col items-center justify-center relative">
              <div className="w-8 h-8 rounded-full bg-white text-[#2563EB] flex items-center justify-center shadow-lg">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </div>
              <span className="text-[10px] text-blue-100 mt-1.5 font-medium">9:16 Reel</span>
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-blue-100 font-medium">
                <Clapperboard className="w-3.5 h-3.5" />
                Hook • Captions • Cut
              </div>
              <div className="h-2 rounded-full bg-white/20 w-full">
                <div className="h-full w-2/3 rounded-full bg-[#60A5FA]" />
              </div>
              <div className="h-2 rounded-full bg-white/15 w-4/5" />
            </div>
          </div>
        )}

        {(theme === 'ads-creative' || theme === 'poster' || theme === 'ad-frame') && (
          <div className="rounded-xl bg-white/12 border border-white/20 p-3.5 flex items-center justify-between gap-3">
            <div className="space-y-2 flex-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-200">
                <Megaphone className="w-3.5 h-3.5" />
                Ad Creative Mockup
              </div>
              <div className="h-2.5 w-5/6 rounded bg-white/80" />
              <div className="h-2 w-2/3 rounded bg-white/40" />
              <div className="inline-block px-2.5 py-1 rounded-md bg-white text-[#0A1628] text-[10px] font-bold">
                Call to Action
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
              <LayoutGrid className="w-5 h-5 text-blue-200" />
            </div>
          </div>
        )}

        {(theme === 'calendar-grid' || theme === 'content-map') && (
          <div className="rounded-xl bg-white/10 border border-white/20 p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-blue-100 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Monthly Content Plan
              </span>
              <span>4 Pillars</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
                <div
                  key={cell}
                  className={`h-5 rounded ${
                    cell % 3 === 0 ? 'bg-[#60A5FA]/60' : 'bg-white/15'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {theme === 'search-blueprint' && (
          <div className="rounded-xl bg-white/10 border border-white/20 p-3.5 space-y-2.5">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white text-[#0A1628] text-xs font-medium">
              <Search className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Search Intent &amp; SEO Blueprint</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-3/4 rounded bg-blue-300/70" />
              <div className="h-1.5 w-full rounded bg-white/40" />
              <div className="h-1.5 w-2/3 rounded bg-white/30" />
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-blue-100/80 pt-1">
        <span>Editable Visual Frame</span>
        <span>Learn with Soundharya</span>
      </div>
    </div>
  );
}
