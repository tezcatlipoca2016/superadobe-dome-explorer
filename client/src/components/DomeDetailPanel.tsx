import { type Dome, connections, domes } from '@/lib/domeData';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface Props {
  dome: Dome;
  onClose: () => void;
}

export default function DomeDetailPanel({ dome, onClose }: Props) {
  const connectedIds = connections
    .filter(c => c.from === dome.id || c.to === dome.id)
    .map(c => c.from === dome.id ? c.to : c.from);
  const connectedDomes = connectedIds.map(id => domes.find(d => d.id === id)).filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="bg-card border border-border rounded-sm overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 border-b border-border flex items-start justify-between"
        style={{ borderLeftWidth: 3, borderLeftColor: dome.color }}>
        <div>
          <div className="font-mono text-xs text-sandstone tracking-wider">{dome.id} — {dome.cluster}</div>
          <h3 className="font-display text-xl text-foreground mt-1">{dome.label}</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{dome.function}</p>
        </div>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
          <X size={18} />
        </button>
      </div>

      {/* Dome Cross Section SVG */}
      <div className="p-4 border-b border-border bg-earth-dark/50">
        <svg viewBox="-6 -1 12 8" className="w-full h-32">
          {/* Ground */}
          <line x1={-6} y1={0} x2={6} y2={0} stroke="#D4A574" strokeWidth="0.05" />
          {/* Dome profile */}
          <path
            d={`M ${-dome.diameter/2} 0 Q ${-dome.diameter/2} ${dome.height} 0 ${dome.height} Q ${dome.diameter/2} ${dome.height} ${dome.diameter/2} 0`}
            fill="none"
            stroke={dome.color}
            strokeWidth="0.12"
          />
          {/* Inner profile */}
          <path
            d={`M ${-dome.innerRadius} 0 Q ${-dome.innerRadius} ${dome.height - dome.wallWidth} 0 ${dome.height - dome.wallWidth} Q ${dome.innerRadius} ${dome.height - dome.wallWidth} ${dome.innerRadius} 0`}
            fill="none"
            stroke={dome.color}
            strokeWidth="0.06"
            strokeDasharray="0.2,0.1"
            opacity={0.5}
          />
          {/* Dimension - diameter */}
          <line x1={-dome.diameter/2} y1={-0.4} x2={dome.diameter/2} y2={-0.4}
            stroke="#D4A574" strokeWidth="0.03" />
          <text x={0} y={-0.55} textAnchor="middle" fill="#D4A574" fontSize="0.5"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            {dome.diameter}m
          </text>
          {/* Dimension - height */}
          <line x1={dome.diameter/2 + 0.5} y1={0} x2={dome.diameter/2 + 0.5} y2={dome.height}
            stroke="#D4A574" strokeWidth="0.03" />
          <text x={dome.diameter/2 + 0.8} y={dome.height/2} textAnchor="start" fill="#D4A574" fontSize="0.45"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            {dome.height}m
          </text>
        </svg>
      </div>

      {/* Specs */}
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Diameter', value: `${dome.diameter}m` },
            { label: 'Height', value: `${dome.height}m` },
            { label: 'Floor Area', value: `${dome.floorArea} m²` },
            { label: 'Volume', value: `${dome.volume} m³` },
            { label: 'Wall Width', value: `${dome.wallWidth * 100}cm` },
            { label: 'Bag Width', value: dome.bagWidth },
            { label: 'Courses', value: `~${dome.courses}` },
            { label: 'Position', value: `(${dome.x}m, ${dome.y}m)` },
          ].map(spec => (
            <div key={spec.label} className="bg-secondary/50 rounded-sm p-2">
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{spec.label}</div>
              <div className="text-sm font-mono text-foreground mt-0.5">{spec.value}</div>
            </div>
          ))}
        </div>

        {/* Connected domes */}
        {connectedDomes.length > 0 && (
          <div className="mt-4">
            <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
              Connected via Passageways ({connectedDomes.length})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {connectedDomes.map(cd => cd && (
                <span key={cd.id} className="inline-flex items-center gap-1 px-2 py-1 bg-secondary rounded-sm text-xs font-mono text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cd.color }} />
                  {cd.id}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
