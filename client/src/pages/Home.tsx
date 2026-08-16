/*
 * DESIGN: Desert Modernism — Earth-toned, blueprint-precision, catenary arch motifs
 * PALETTE: Charcoal base, sandstone accents, terracotta interactive, cream text
 * FONTS: DM Serif Display (headings), IBM Plex Mono (data), DM Sans (body)
 */

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import InteractiveSitePlan from '@/components/InteractiveSitePlan';
import DomeDetailPanel from '@/components/DomeDetailPanel';
import CrossSectionView from '@/components/CrossSectionView';
import DomeScheduleTable from '@/components/DomeScheduleTable';
import ConstructionDetails from '@/components/ConstructionDetails';
import ConstructionTimeline from '@/components/ConstructionTimeline';
import ImageCarousel, { type CarouselImage } from '@/components/ImageCarousel';
import VisualGallery from '@/components/VisualGallery';
import QuoteRequestForm from '@/components/QuoteRequestForm';
import VerifiedStories from '@/components/VerifiedStories';
import { type Dome, stats } from '@/lib/domeData';
import { AnimatePresence } from 'framer-motion';
import { ChevronDown, Clock3, Compass, Layers, Ruler, Hammer, BookOpen, MessageCircle, Send } from 'lucide-react';

const HERO_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310419663029268014/Fc7vDNid5GZLT5Rb68PKsM/01_aerial_view_TalkiKalli_0e4923a5.webp';
const INTERIOR_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310419663029268014/Fc7vDNid5GZLT5Rb68PKsM/dome-interior-YQHjziPTaEhpitSzx3Qrd2.webp';
const CLUSTER_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310419663029268014/Fc7vDNid5GZLT5Rb68PKsM/pasted_file_sCdcMZ_image_d1152382.png';

const CAROUSEL_IMAGES: CarouselImage[] = [
  {
    src: HERO_IMG,
    alt: 'Aerial view of complete 22-dome superadobe complex with beach access and sports field',
    caption: 'Complete 22-dome village with beach access, sports field, and integrated landscaping',
  },
  {
    src: CLUSTER_IMG,
    alt: 'Close-up cluster of superadobe domes showing catenary geometry and earth construction',
    caption: 'Dome cluster detail showing catenary arch geometry, earth-filled walls, and arched passageways',
  },
  {
    src: INTERIOR_IMG,
    alt: 'Interior of a superadobe dome showing curved ceiling and arched doorway',
    caption: 'Interior view showing catenary dome ceiling, earth-plastered walls, and arched passageway',
  },
];

function Section({ id, children, className = '' }: { id: string; children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function SectionHeader({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="font-mono text-xs text-terracotta tracking-[0.3em] uppercase mb-2">{number}</div>
      <h2 className="font-display text-3xl sm:text-4xl text-foreground leading-tight">{title}</h2>
      <p className="text-muted-foreground mt-2 max-w-xl text-sm sm:text-base leading-relaxed">{subtitle}</p>
    </div>
  );
}

/* Catenary arch SVG divider */
function ArchDivider() {
  return (
    <div className="w-full flex justify-center py-8 opacity-20">
      <svg viewBox="0 0 200 30" className="w-48 h-6">
        <path d="M 0 30 Q 0 0 100 0 Q 200 0 200 30" fill="none" stroke="#D4A574" strokeWidth="0.8" />
      </svg>
    </div>
  );
}

export default function Home() {
  const [selectedDome, setSelectedDome] = useState<Dome | null>(null);
  const [mobileNav, setMobileNav] = useState(false);

  const navItems = [
    { href: '#gallery', label: 'Gallery', icon: Compass },
    { href: '#overview', label: 'Overview', icon: Compass },
    { href: '#site-plan', label: 'Site Plan', icon: Layers },
    { href: '#cross-sections', label: 'Sections', icon: Ruler },
    { href: '#schedule', label: 'Schedule', icon: BookOpen },
    { href: '#construction', label: 'Construction', icon: Hammer },
    { href: '#timeline', label: 'Timeline', icon: Clock3 },
    { href: '#stories', label: 'Stories', icon: MessageCircle },
    { href: '#quote', label: 'Quote', icon: Send },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
        <div className="container flex items-center justify-between h-14">
          <a href="#" className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-6 h-6">
              <path d="M 4 20 Q 4 4 12 4 Q 20 4 20 20" fill="none" stroke="#D4A574" strokeWidth="1.5" />
              <line x1="4" y1="20" x2="20" y2="20" stroke="#D4A574" strokeWidth="1.5" />
            </svg>
            <span className="font-display text-lg text-foreground">Dome<span className="text-sandstone">Explorer</span></span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <a key={item.href} href={item.href}
                className="px-3 py-1.5 text-xs font-mono text-muted-foreground hover:text-sandstone transition-colors">
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile nav toggle */}
          <button className="md:hidden p-2 text-muted-foreground" onClick={() => setMobileNav(!mobileNav)}>
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={mobileNav ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile nav dropdown */}
        <AnimatePresence>
          {mobileNav && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-card border-b border-border"
            >
              <div className="p-4 space-y-1">
                {navItems.map(item => (
                  <a key={item.href} href={item.href}
                    onClick={() => setMobileNav(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm font-mono text-muted-foreground hover:text-sandstone transition-colors">
                    <item.icon size={14} />
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Aerial view of superadobe dome village complex"
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        </div>

        <div className="relative container pb-16 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="font-mono text-xs text-terracotta tracking-[0.4em] uppercase mb-4">
              SuperAdobe / CalEarth Method
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground leading-[1.1] max-w-3xl">
              22-Dome Complex<br />
              <span className="text-sandstone">Blueprint Explorer</span>
            </h1>
            <p className="text-muted-foreground mt-4 max-w-lg text-base sm:text-lg leading-relaxed">
              An interactive architectural guide to a superadobe dome village designed for a 1-hectare lot.
              Three dome sizes — 3m, 6m, and 9m — connected by catenary arch passageways.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 mt-8">
              {[
                { value: '22', label: 'Domes' },
                { value: '376 m²', label: 'Floor Area' },
                { value: '1 ha', label: 'Lot Size' },
                { value: '33', label: 'Passageways' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="font-display text-2xl text-sandstone">{stat.value}</div>
                  <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-6 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="text-sandstone/50" size={24} />
          </motion.div>
        </div>
      </header>

      {/* Gallery Section */}
      <Section id="gallery" className="py-16 sm:py-24">
        <div className="container">
          <SectionHeader
            number="00 — Gallery"
            title="Visual Tour & Construction Archive"
            subtitle="Explore the 22-dome complex through aerial photography, construction phases, and interior views with category filtering."
          />
          <div className="space-y-12">
            <ImageCarousel images={CAROUSEL_IMAGES} autoPlayInterval={6000} />
            <div className="pt-8 border-t border-border">
              <h3 className="font-display text-2xl text-foreground mb-6">Phase & Detail Archive</h3>
              <VisualGallery />
            </div>
          </div>
        </div>
      </Section>

      <ArchDivider />

      {/* Overview Section */}
      <Section id="overview" className="py-16 sm:py-24">
        <div className="container">
          <SectionHeader
            number="01 — Overview"
            title="Earth Architecture for Modern Living"
            subtitle="Inspired by Nader Khalili's CalEarth method, this complex uses long sandbag tubes filled with earth and reinforced with barbed wire to create earthquake-resistant, fireproof dome structures."
          />

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-sm p-5">
                <h3 className="font-display text-xl text-foreground mb-3">Dome Size Distribution</h3>
                <div className="space-y-3">
                  {[
                    { size: '9m', count: stats.large9m, pct: (stats.large9m / stats.totalDomes * 100), color: '#C2703E', use: 'Great Hall, Workshop, Community' },
                    { size: '6m', count: stats.medium6m, pct: (stats.medium6m / stats.totalDomes * 100), color: '#D4A574', use: 'Bedrooms, Kitchen, Library, Foyer' },
                    { size: '3m', count: stats.small3m, pct: (stats.small3m / stats.totalDomes * 100), color: '#A89279', use: 'Bathrooms, Storage, Utility' },
                  ].map(item => (
                    <div key={item.size}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-mono text-foreground">{item.size} Domes ({item.count})</span>
                        <span className="font-mono text-muted-foreground">{Math.round(item.pct)}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-sm overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.pct}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full rounded-sm"
                          style={{ backgroundColor: item.color }}
                        />
                      </div>
                      <div className="text-[10px] font-mono text-muted-foreground mt-0.5">{item.use}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card border border-border rounded-sm p-5">
                <h3 className="font-display text-xl text-foreground mb-3">Key Specifications</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Construction', value: 'SuperAdobe' },
                    { label: 'Reinforcement', value: '4-pt Barbed Wire' },
                    { label: 'Foundation', value: 'Rubble Trench' },
                    { label: 'Dome Profile', value: 'Catenary Curve' },
                    { label: 'Fill Material', value: 'On-site Earth' },
                    { label: 'Finish', value: 'Earth-Cement Plaster' },
                  ].map(spec => (
                    <div key={spec.label} className="py-2 border-b border-border/30">
                      <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{spec.label}</div>
                      <div className="text-sm text-foreground mt-0.5">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <img
                src={INTERIOR_IMG}
                alt="Interior of a superadobe dome showing curved ceiling and arched doorway"
                className="w-full rounded-sm border border-border"
              />
              <p className="text-xs font-mono text-muted-foreground">
                Interior view showing the catenary dome ceiling, earth-plastered walls, and arched passageway connecting adjacent domes.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <ArchDivider />

      {/* Interactive Site Plan */}
      <Section id="site-plan" className="py-16 sm:py-24">
        <div className="container">
          <SectionHeader
            number="02 — Site Plan"
            title="1-Hectare Lot Layout"
            subtitle="All 22 domes arranged within a 100m × 100m boundary. Click any dome to explore its specifications. Filter by cluster to understand the spatial organization."
          />

          <div className="grid lg:grid-cols-[1fr,340px] gap-6">
            <InteractiveSitePlan
              onDomeSelect={setSelectedDome}
              selectedDome={selectedDome}
            />

            <AnimatePresence mode="wait">
              {selectedDome ? (
                <DomeDetailPanel
                  key={selectedDome.id}
                  dome={selectedDome}
                  onClose={() => setSelectedDome(null)}
                />
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-card border border-border border-dashed rounded-sm p-6 flex flex-col items-center justify-center text-center"
                >
                  <svg viewBox="0 0 48 48" className="w-12 h-12 mb-3 opacity-30">
                    <circle cx="24" cy="24" r="16" fill="none" stroke="#D4A574" strokeWidth="1" strokeDasharray="3,2" />
                    <path d="M 16 32 Q 16 16 24 16 Q 32 16 32 32" fill="none" stroke="#D4A574" strokeWidth="1" />
                  </svg>
                  <p className="text-sm text-muted-foreground">Click a dome on the site plan to view its details</p>
                  <p className="text-xs text-muted-foreground/60 mt-1 font-mono">Hover to preview</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Section>

      <ArchDivider />

      {/* Cross Sections */}
      <Section id="cross-sections" className="py-16 sm:py-24">
        <div className="container">
          <SectionHeader
            number="03 — Cross Sections"
            title="Dome Profiles & Dimensions"
            subtitle="Each dome follows a catenary curve — the ideal shape for compression-only structures. Select a size to explore its proportions, wall assembly, and interior volume."
          />
          <CrossSectionView />
        </div>
      </Section>

      <ArchDivider />

      {/* Dome Schedule */}
      <Section id="schedule" className="py-16 sm:py-24">
        <div className="container">
          <SectionHeader
            number="04 — Dome Schedule"
            title="Complete Dome Inventory"
            subtitle="All 22 domes with their dimensions, floor areas, volumes, and cluster assignments. Sort and filter to find specific domes."
          />
          <DomeScheduleTable />
        </div>
      </Section>

      <ArchDivider />

      {/* Construction Details */}
      <Section id="construction" className="py-16 sm:py-24">
        <div className="container">
          <SectionHeader
            number="05 — Construction"
            title="Building with Earth"
            subtitle="Wall assembly details, complete materials schedule, and step-by-step construction sequence for the 22-dome complex."
          />
          <ConstructionDetails />
        </div>
      </Section>

      <ArchDivider />

      {/* Construction Timeline */}
      <Section id="timeline" className="py-16 sm:py-24">
        <div className="container">
          <SectionHeader
            number="06 — Timeline"
            title="From first survey to living village"
            subtitle="Select a phase to see the indicative duration, dependencies, and practical outputs for a 22-dome build sequence."
          />
          <ConstructionTimeline />
        </div>
      </Section>

      <ArchDivider />

      {/* Verified Stories */}
      <Section id="stories" className="py-16 sm:py-24">
        <div className="container">
          <SectionHeader
            number="07 — Stories"
            title="Credibility, documented honestly"
            subtitle="A place for verified client voices and project case studies — published only when the source and permission are clear."
          />
          <VerifiedStories />
        </div>
      </Section>

      <ArchDivider />

      {/* Quote Request */}
      <Section id="quote" className="py-16 sm:py-24">
        <div className="container">
          <SectionHeader
            number="08 — Quote"
            title="Shape a brief for your land"
            subtitle="Start with the site, the climate, and the way people should move through it. Use the intake below to outline a custom dome configuration."
          />
          <QuoteRequestForm />
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path d="M 4 20 Q 4 4 12 4 Q 20 4 20 20" fill="none" stroke="#D4A574" strokeWidth="1.5" />
                  <line x1="4" y1="20" x2="20" y2="20" stroke="#D4A574" strokeWidth="1.5" />
                </svg>
                <span className="font-display text-base text-foreground">DomeExplorer</span>
              </div>
              <p className="text-xs text-muted-foreground max-w-md">
                Architectural blueprints for a 22-dome superadobe complex. Based on the CalEarth / Nader Khalili
                method of earth architecture. Designed for a 1-hectare lot.
              </p>
            </div>
            <div className="text-right">
              <div className="text-xs font-mono text-muted-foreground">
                22 Domes · 376 m² · 1 Hectare
              </div>
              <div className="text-[10px] font-mono text-muted-foreground/50 mt-1">
                π ≈ 3.14 · Mixed Configuration
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
