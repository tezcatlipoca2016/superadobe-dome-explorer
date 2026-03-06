import { useState } from 'react';
import { motion } from 'framer-motion';

const domeProfiles = [
  { diameter: 3, height: 2.1, wallWidth: 0.30, bagWidth: '14" (35cm)', courses: 19, area: 3.8, volume: 4.7, label: 'Small Dome', use: 'Utility / Bath / Storage' },
  { diameter: 6, height: 4.2, wallWidth: 0.40, bagWidth: '18" (45cm)', courses: 38, area: 21.2, volume: 51.6, label: 'Medium Dome', use: 'Bedroom / Kitchen / Study' },
  { diameter: 9, height: 6.3, wallWidth: 0.45, bagWidth: '20" (50cm)', courses: 57, area: 52.8, volume: 187.6, label: 'Large Dome', use: 'Great Hall / Workshop / Community' },
];

export default function CrossSectionView() {
  const [activeIndex, setActiveIndex] = useState(1);
  const profile = domeProfiles[activeIndex];

  return (
    <div>
      {/* Size selector */}
      <div className="flex gap-2 mb-6">
        {domeProfiles.map((p, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`flex-1 py-3 px-4 rounded-sm font-mono text-sm transition-all border ${
              activeIndex === i
                ? 'bg-sandstone/20 border-sandstone text-sandstone'
                : 'bg-secondary/50 border-border text-muted-foreground hover:border-sandstone/50'
            }`}
          >
            <div className="text-lg font-display">{p.diameter}m</div>
            <div className="text-[10px] uppercase tracking-wider mt-1">{p.label}</div>
          </button>
        ))}
      </div>

      {/* Cross Section Drawing */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-earth-dark border border-border rounded-sm p-6"
      >
        <svg viewBox="-7 -2 14 10" className="w-full h-64 sm:h-80">
          <defs>
            <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C2703E" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#8B7355" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Ground hatching */}
          <line x1={-7} y1={0} x2={7} y2={0} stroke="#D4A574" strokeWidth="0.04" />
          {Array.from({ length: 28 }, (_, i) => (
            <line key={i} x1={-7 + i} y1={0} x2={-7.3 + i} y2={0.3}
              stroke="#D4A574" strokeWidth="0.02" opacity={0.3} />
          ))}

          {/* Foundation */}
          <rect x={-profile.diameter/2 - 0.3} y={0} width={profile.diameter + 0.6} height={0.6}
            fill="#5a4a3a" fillOpacity={0.4} stroke="#D4A574" strokeWidth="0.03" />
          <text x={0} y={0.4} textAnchor="middle" fill="#D4A574" fontSize="0.3"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            RUBBLE TRENCH FOUNDATION
          </text>

          {/* Outer dome profile */}
          <path
            d={`M ${-profile.diameter/2} 0 
                C ${-profile.diameter/2} ${profile.height * 0.8} ${-profile.diameter * 0.15} ${profile.height} 0 ${profile.height} 
                C ${profile.diameter * 0.15} ${profile.height} ${profile.diameter/2} ${profile.height * 0.8} ${profile.diameter/2} 0`}
            fill="url(#wallGrad)"
            stroke="#D4A574"
            strokeWidth="0.06"
          />

          {/* Inner dome profile */}
          {(() => {
            const ir = profile.diameter/2 - profile.wallWidth;
            const ih = profile.height - profile.wallWidth;
            return (
              <path
                d={`M ${-ir} 0 
                    C ${-ir} ${ih * 0.8} ${-ir * 0.3} ${ih} 0 ${ih} 
                    C ${ir * 0.3} ${ih} ${ir} ${ih * 0.8} ${ir} 0`}
                fill="rgba(28,25,23,0.8)"
                stroke="#D4A574"
                strokeWidth="0.04"
                strokeDasharray="0.15,0.1"
              />
            );
          })()}

          {/* Course lines */}
          {Array.from({ length: Math.min(profile.courses, 30) }, (_, i) => {
            const y = (i + 1) * (profile.height / Math.min(profile.courses, 30));
            if (y > profile.height * 0.95 || y < 0.3) return null;
            const ratio = 1 - Math.pow(y / profile.height, 0.7);
            const x = (profile.diameter / 2) * ratio;
            if (x < 0.3) return null;
            return (
              <line key={i} x1={-x} y1={y} x2={x} y2={y}
                stroke="#D4A574" strokeWidth="0.015" opacity={0.2} />
            );
          })}

          {/* Barbed wire callout */}
          <line x1={profile.diameter/2 - 0.1} y1={profile.height * 0.3}
            x2={profile.diameter/2 + 1.5} y2={profile.height * 0.3}
            stroke="#C2703E" strokeWidth="0.02" />
          <text x={profile.diameter/2 + 1.6} y={profile.height * 0.3 + 0.1}
            fill="#C2703E" fontSize="0.28" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            BARBED WIRE
          </text>
          <text x={profile.diameter/2 + 1.6} y={profile.height * 0.3 + 0.4}
            fill="#C2703E" fontSize="0.22" opacity={0.7} style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            between courses
          </text>

          {/* Wall thickness callout */}
          <line x1={-profile.diameter/2 + profile.wallWidth/2} y1={profile.height * 0.5}
            x2={-profile.diameter/2 - 1.5} y2={profile.height * 0.6}
            stroke="#C2703E" strokeWidth="0.02" />
          <text x={-profile.diameter/2 - 1.6} y={profile.height * 0.6 + 0.1}
            fill="#C2703E" fontSize="0.28" textAnchor="end" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            WALL: {profile.bagWidth}
          </text>

          {/* Dimension - diameter */}
          <line x1={-profile.diameter/2} y1={-0.6} x2={profile.diameter/2} y2={-0.6}
            stroke="#D4A574" strokeWidth="0.03" markerStart="url(#arrowL)" markerEnd="url(#arrowR)" />
          <line x1={-profile.diameter/2} y1={-0.8} x2={-profile.diameter/2} y2={-0.4}
            stroke="#D4A574" strokeWidth="0.02" />
          <line x1={profile.diameter/2} y1={-0.8} x2={profile.diameter/2} y2={-0.4}
            stroke="#D4A574" strokeWidth="0.02" />
          <rect x={-1} y={-0.85} width={2} height={0.5} fill="rgba(28,25,23,0.9)" />
          <text x={0} y={-0.5} textAnchor="middle" fill="#D4A574" fontSize="0.4" fontWeight="bold"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            {profile.diameter}m
          </text>

          {/* Dimension - height */}
          <line x1={profile.diameter/2 + 0.8} y1={0} x2={profile.diameter/2 + 0.8} y2={profile.height}
            stroke="#D4A574" strokeWidth="0.03" />
          <line x1={profile.diameter/2 + 0.6} y1={0} x2={profile.diameter/2 + 1} y2={0}
            stroke="#D4A574" strokeWidth="0.02" />
          <line x1={profile.diameter/2 + 0.6} y1={profile.height} x2={profile.diameter/2 + 1} y2={profile.height}
            stroke="#D4A574" strokeWidth="0.02" />
          <text x={profile.diameter/2 + 1.1} y={profile.height/2 + 0.1}
            fill="#D4A574" fontSize="0.4" fontWeight="bold"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            {profile.height}m
          </text>

          {/* Floor area label */}
          <text x={0} y={0.9} textAnchor="middle" fill="#F5F0E8" fontSize="0.35"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            Floor: {profile.area} m² | Vol: {profile.volume} m³
          </text>
        </svg>

        {/* Specs row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          {[
            { label: 'Courses', value: `~${profile.courses}` },
            { label: 'Bag Width', value: profile.bagWidth },
            { label: 'Corbelling', value: '~2cm/course' },
            { label: 'Typical Use', value: profile.use },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{s.label}</div>
              <div className="text-sm font-mono text-sandstone mt-0.5">{s.value}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
