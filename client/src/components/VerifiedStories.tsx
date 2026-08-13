/*
 * DESIGN: Desert Modernism — trust section as an editorial archive, not a fake review wall
 * CONTENT RULE: Never invent testimonials, ratings, client names, or outcomes
 * PALETTE: Sandstone paper, charcoal type, terracotta indexing, restrained borders
 * BEHAVIOR: Honest empty state with clear requirements for verified stories
 */

import { ArrowUpRight, BookOpen, FileCheck2, Quote, ShieldCheck } from 'lucide-react';

const storyRequirements = [
  {
    icon: FileCheck2,
    label: 'Source material',
    text: 'A real client quote, project note, or approved case-study excerpt.',
  },
  {
    icon: ShieldCheck,
    label: 'Verification',
    text: 'Permission to publish the name, project context, and attributed result.',
  },
  {
    icon: BookOpen,
    label: 'Useful detail',
    text: 'A clear lesson about climate, construction, comfort, or community use.',
  },
];

export default function VerifiedStories() {
  return (
    <div className="grid lg:grid-cols-[1fr,1.25fr] gap-8 lg:gap-12 items-start">
      <div className="space-y-6">
        <div className="flex items-center gap-3 text-terracotta">
          <Quote size={22} strokeWidth={1.5} />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em]">Trust, with a paper trail</span>
        </div>
        <h3 className="font-display text-3xl sm:text-4xl text-foreground leading-tight">Good earth architecture should be accountable to lived experience.</h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
          This space is intentionally ready for verified client testimonials and documented project stories. No endorsements are published here until the source, attribution, and permission are confirmed.
        </p>
        <a
          href="#quote"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sandstone transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-sandstone/50"
        >
          Share a verified story
          <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="border border-border bg-card/70">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">Archive status</div>
            <div className="font-display text-xl text-foreground mt-1">Verified stories awaiting publication</div>
          </div>
          <div className="font-mono text-xs text-muted-foreground">00 / 03</div>
        </div>

        <div className="divide-y divide-border">
          {storyRequirements.map(({ icon: Icon, label, text }, index) => (
            <div key={label} className="grid grid-cols-[auto,1fr] gap-4 px-5 py-5 sm:px-6">
              <div className="w-9 h-9 border border-sandstone/40 flex items-center justify-center text-sandstone">
                <Icon size={17} strokeWidth={1.5} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-terracotta">0{index + 1}</span>
                  <h4 className="text-sm font-medium text-foreground">{label}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mt-1 max-w-lg">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border bg-background/50 px-5 py-4 sm:px-6">
          <p className="font-mono text-[10px] uppercase tracking-wider leading-relaxed text-muted-foreground">
            Editorial note: credibility comes from traceable experience, not placeholder praise.
          </p>
        </div>
      </div>
    </div>
  );
}
