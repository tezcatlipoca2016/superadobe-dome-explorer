/*
 * DESIGN: Desert Modernism — construction sequence as a measured field notebook
 * CONTENT: Durations are indicative planning ranges, not contractual promises
 * PALETTE: Terracotta milestones, sandstone progress, charcoal field, cream type
 * INTERACTION: Click or keyboard-select a phase to reveal dependencies and deliverables
 */

import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Hammer, Layers3, Leaf, Ruler, ShieldCheck } from 'lucide-react';

const phases = [
  {
    id: '01',
    title: 'Survey + setting out',
    duration: '2–4 weeks',
    range: 'Weeks 01–04',
    icon: Compass,
    summary: 'Translate the 1-hectare brief into a buildable site strategy.',
    detail: 'Confirm boundaries, contours, water movement, access, prevailing winds, and the location of the 100m × 100m planning envelope before earthwork begins.',
    outputs: ['Site survey and datum', 'Drainage strategy', 'Staked dome centers'],
    dependency: 'Requires a confirmed lot boundary and basic geotechnical review.',
  },
  {
    id: '02',
    title: 'Foundation + drainage',
    duration: '1–2 weeks',
    range: 'Weeks 03–05',
    icon: Layers3,
    summary: 'Give every dome a dry, stable line of contact with the ground.',
    detail: 'Excavate rubble trenches, prepare capillary breaks, and establish surface drainage so the superadobe courses stay protected from standing water.',
    outputs: ['Rubble trench foundation', 'Drainage swales', 'Compacted floor build-up'],
    dependency: 'Follows the site setting-out and requires approved levels.',
  },
  {
    id: '03',
    title: 'Superadobe courses',
    duration: '8–14 weeks',
    range: 'Weeks 05–19',
    icon: Hammer,
    summary: 'Build the catenary walls course by course with earth-filled tubes.',
    detail: 'Lay the continuous superadobe tubes, introduce barbed wire between courses, and shape each 3m, 6m, or 9m dome profile as the wall rises toward the crown.',
    outputs: ['22 dome shells', 'Barbed-wire reinforcement', 'Integrated passageway profiles'],
    dependency: 'Requires a stable foundation, tested fill mix, and weather protection.',
  },
  {
    id: '04',
    title: 'Openings + bond beam',
    duration: '2–3 weeks',
    range: 'Weeks 17–21',
    icon: Ruler,
    summary: 'Lock in the geometry around doors, windows, and transitions.',
    detail: 'Install bucks and lintel details, refine arched passageways, and complete any ring or bond-beam strategy required by the final structural design.',
    outputs: ['Door and window openings', 'Passageway arches', 'Crown and ring details'],
    dependency: 'Coordinates with the upper shell courses and final engineering review.',
  },
  {
    id: '05',
    title: 'Plaster + waterproofing',
    duration: '4–6 weeks',
    range: 'Weeks 21–27',
    icon: ShieldCheck,
    summary: 'Protect the earth construction and tune the interior atmosphere.',
    detail: 'Apply compatible interior and exterior plaster systems, detail flashings and thresholds, and verify that water sheds away from every dome and connection.',
    outputs: ['Earth-lime interior finish', 'Exterior protective coat', 'Sealed thresholds'],
    dependency: 'Requires sufficiently dry shells and a coordinated finish sample.',
  },
  {
    id: '06',
    title: 'Services + landscape',
    duration: '4–8 weeks',
    range: 'Weeks 26–34',
    icon: Leaf,
    summary: 'Bring the village to life with utilities, planting, and testing.',
    detail: 'Complete electrical and plumbing fit-out, install fixtures, shape courtyards and paths, establish planting zones, and run a practical handover checklist.',
    outputs: ['Utilities and fixtures', 'Courtyard planting', 'Commissioning checklist'],
    dependency: 'Follows weather-tight finishes and coordinated service routes.',
  },
];

export default function ConstructionTimeline() {
  const [activeId, setActiveId] = useState(phases[0].id);
  const activePhase = phases.find(phase => phase.id === activeId) ?? phases[0];
  const ActiveIcon = activePhase.icon;

  return (
    <div className="grid lg:grid-cols-[0.82fr,1.18fr] gap-8 lg:gap-12 items-start">
      <div className="space-y-4" role="tablist" aria-label="Construction phases">
        {phases.map(phase => {
          const Icon = phase.icon;
          const isActive = phase.id === activeId;
          return (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`phase-panel-${phase.id}`}
              onClick={() => setActiveId(phase.id)}
              onKeyDown={event => {
                if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                  event.preventDefault();
                  const nextIndex = (phases.findIndex(item => item.id === phase.id) + 1) % phases.length;
                  setActiveId(phases[nextIndex].id);
                }
                if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                  event.preventDefault();
                  const currentIndex = phases.findIndex(item => item.id === phase.id);
                  const nextIndex = (currentIndex - 1 + phases.length) % phases.length;
                  setActiveId(phases[nextIndex].id);
                }
              }}
              className={`group w-full text-left border px-4 py-4 transition-all focus:outline-none focus:ring-2 focus:ring-sandstone/60 ${
                isActive
                  ? 'border-sandstone bg-card shadow-[0_12px_30px_rgba(0,0,0,0.12)]'
                  : 'border-border bg-background/30 hover:border-sandstone/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 w-8 h-8 border flex items-center justify-center shrink-0 transition-colors ${isActive ? 'border-sandstone text-sandstone' : 'border-border text-muted-foreground group-hover:text-sandstone'}`}>
                  <Icon size={15} strokeWidth={1.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className={`font-mono text-[10px] tracking-wider ${isActive ? 'text-terracotta' : 'text-muted-foreground'}`}>{phase.id}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{phase.duration}</span>
                  </div>
                  <h3 className={`font-display text-lg mt-1 ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>{phase.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1">{phase.summary}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div id={`phase-panel-${activePhase.id}`} role="tabpanel" aria-live="polite" className="border border-border bg-card/80 p-5 sm:p-7 min-h-[420px]">
        <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-terracotta">Selected phase · {activePhase.id}</div>
            <h3 className="font-display text-3xl text-foreground mt-2">{activePhase.title}</h3>
          </div>
          <div className="w-11 h-11 border border-sandstone/50 flex items-center justify-center text-sandstone shrink-0">
            <ActiveIcon size={20} strokeWidth={1.5} />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 py-5 border-b border-border">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Indicative duration</div>
            <div className="font-display text-2xl text-sandstone mt-1">{activePhase.duration}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Planning window</div>
            <div className="font-mono text-sm text-foreground mt-2">{activePhase.range}</div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed py-5">{activePhase.detail}</p>

        <div className="grid sm:grid-cols-2 gap-6 pt-1">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Primary outputs</div>
            <ul className="space-y-2">
              {activePhase.outputs.map(output => (
                <li key={output} className="flex items-start gap-2 text-sm text-foreground">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-sandstone" />
                  <span>{output}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-l border-border pl-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Dependency note</div>
            <p className="text-xs text-muted-foreground leading-relaxed">{activePhase.dependency}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-7 pt-4 border-t border-border/60 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
          <ArrowRight size={14} className="text-terracotta" />
          Indicative sequence for early planning — validate locally with qualified professionals
        </div>
      </div>
    </div>
  );
}
