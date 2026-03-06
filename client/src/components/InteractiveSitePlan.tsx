import { useState, useCallback } from 'react';
import { domes, connections, clusters, LOT_SIZE, type Dome } from '@/lib/domeData';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onDomeSelect: (dome: Dome | null) => void;
  selectedDome: Dome | null;
}

export default function InteractiveSitePlan({ onDomeSelect, selectedDome }: Props) {
  const [hoveredDome, setHoveredDome] = useState<string | null>(null);
  const [activeCluster, setActiveCluster] = useState<string | null>(null);

  const padding = 5;
  const viewSize = LOT_SIZE + padding * 2;
  const scale = 1;

  const getDomeById = useCallback((id: string) => domes.find(d => d.id === id), []);

  const getClusterForDome = (domeId: string) => {
    return clusters.find(c => c.domes.includes(domeId));
  };

  const isDomeHighlighted = (dome: Dome) => {
    if (activeCluster) return getClusterForDome(dome.id)?.name === activeCluster;
    return true;
  };

  return (
    <div className="w-full">
      {/* Cluster filter pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setActiveCluster(null)}
          className={`px-3 py-1.5 rounded-sm text-xs font-mono transition-all ${
            !activeCluster
              ? 'bg-sandstone text-earth-dark'
              : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
          }`}
        >
          All Clusters
        </button>
        {clusters.map(c => (
          <button
            key={c.name}
            onClick={() => setActiveCluster(activeCluster === c.name ? null : c.name)}
            className={`px-3 py-1.5 rounded-sm text-xs font-mono transition-all flex items-center gap-1.5 ${
              activeCluster === c.name
                ? 'bg-sandstone text-earth-dark'
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
            }`}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
            {c.name}
          </button>
        ))}
      </div>

      {/* SVG Site Plan */}
      <div className="relative w-full aspect-square max-w-[700px] mx-auto border border-border rounded-sm overflow-hidden bg-earth-dark">
        <svg
          viewBox={`${-padding} ${-padding} ${viewSize} ${viewSize}`}
          className="w-full h-full"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(212,165,116,0.08)" strokeWidth="0.2" />
            </pattern>
            <pattern id="gridMajor" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(212,165,116,0.15)" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect x={-padding} y={-padding} width={viewSize} height={viewSize} fill="url(#grid)" />
          <rect x={-padding} y={-padding} width={viewSize} height={viewSize} fill="url(#gridMajor)" />

          {/* 1-Hectare Lot Boundary */}
          <rect
            x={0} y={0} width={LOT_SIZE} height={LOT_SIZE}
            fill="none"
            stroke="#D4A574"
            strokeWidth="0.5"
            strokeDasharray="2,1"
            opacity={0.6}
          />

          {/* Lot dimension labels */}
          <text x={50} y={-1.5} textAnchor="middle" fill="#D4A574" fontSize="2.5" opacity={0.7}>
            100 m
          </text>
          <text x={-2} y={50} textAnchor="middle" fill="#D4A574" fontSize="2.5" opacity={0.7}
            transform="rotate(-90, -2, 50)">
            100 m
          </text>

          {/* Corner markers */}
          {[[0,0],[100,0],[0,100],[100,100]].map(([cx,cy], i) => (
            <g key={i}>
              <line x1={cx - 2} y1={cy} x2={cx + 2} y2={cy} stroke="#D4A574" strokeWidth="0.3" opacity={0.5} />
              <line x1={cx} y1={cy - 2} x2={cx} y2={cy + 2} stroke="#D4A574" strokeWidth="0.3" opacity={0.5} />
            </g>
          ))}

          {/* Connections / Passageways */}
          {connections.map((conn, i) => {
            const from = getDomeById(conn.from);
            const to = getDomeById(conn.to);
            if (!from || !to) return null;
            const opacity = (activeCluster && (!isDomeHighlighted(from) || !isDomeHighlighted(to))) ? 0.1 : 0.4;
            return (
              <line
                key={i}
                x1={from.x} y1={from.y}
                x2={to.x} y2={to.y}
                stroke="#D4A574"
                strokeWidth="0.8"
                opacity={opacity}
              />
            );
          })}

          {/* Domes */}
          {domes.map(dome => {
            const r = dome.diameter / 2 * scale;
            const isHovered = hoveredDome === dome.id;
            const isSelected = selectedDome?.id === dome.id;
            const highlighted = isDomeHighlighted(dome);
            const cluster = getClusterForDome(dome.id);
            const opacity = highlighted ? 1 : 0.15;

            return (
              <g
                key={dome.id}
                onClick={() => onDomeSelect(isSelected ? null : dome)}
                onMouseEnter={() => setHoveredDome(dome.id)}
                onMouseLeave={() => setHoveredDome(null)}
                style={{ cursor: 'pointer' }}
                opacity={opacity}
              >
                {/* Outer wall */}
                <circle
                  cx={dome.x} cy={dome.y} r={r}
                  fill={cluster?.color || dome.color}
                  fillOpacity={isSelected ? 0.5 : isHovered ? 0.4 : 0.25}
                  stroke={isSelected ? '#F5F0E8' : (cluster?.color || dome.color)}
                  strokeWidth={isSelected ? 0.6 : isHovered ? 0.5 : 0.3}
                />
                {/* Inner space */}
                <circle
                  cx={dome.x} cy={dome.y} r={r - dome.wallWidth}
                  fill="rgba(28,25,23,0.7)"
                  stroke={cluster?.color || dome.color}
                  strokeWidth="0.15"
                  strokeDasharray="0.5,0.5"
                />
                {/* Center cross */}
                <line x1={dome.x - 0.5} y1={dome.y} x2={dome.x + 0.5} y2={dome.y}
                  stroke="#D4A574" strokeWidth="0.1" opacity={0.4} />
                <line x1={dome.x} y1={dome.y - 0.5} x2={dome.x} y2={dome.y + 0.5}
                  stroke="#D4A574" strokeWidth="0.1" opacity={0.4} />
                {/* Label */}
                <text
                  x={dome.x} y={dome.y - 0.3}
                  textAnchor="middle"
                  fill="#F5F0E8"
                  fontSize={dome.diameter >= 9 ? 2.2 : dome.diameter >= 6 ? 1.8 : 1.3}
                  fontWeight="600"
                >
                  {dome.id}
                </text>
                <text
                  x={dome.x} y={dome.y + 1.5}
                  textAnchor="middle"
                  fill="#D4A574"
                  fontSize={dome.diameter >= 9 ? 1.5 : dome.diameter >= 6 ? 1.2 : 0.9}
                  opacity={0.8}
                >
                  {dome.diameter}m
                </text>
              </g>
            );
          })}

          {/* North Arrow */}
          <g transform="translate(94, 8)">
            <line x1={0} y1={3} x2={0} y2={-2} stroke="#D4A574" strokeWidth="0.4" />
            <polygon points="0,-3 -1,0 1,0" fill="#D4A574" />
            <text x={0} y={-4} textAnchor="middle" fill="#D4A574" fontSize="2.5" fontWeight="bold">N</text>
          </g>

          {/* Scale bar */}
          <g transform="translate(5, 96)">
            <line x1={0} y1={0} x2={10} y2={0} stroke="#D4A574" strokeWidth="0.3" />
            <line x1={0} y1={-0.5} x2={0} y2={0.5} stroke="#D4A574" strokeWidth="0.3" />
            <line x1={10} y1={-0.5} x2={10} y2={0.5} stroke="#D4A574" strokeWidth="0.3" />
            <text x={5} y={2} textAnchor="middle" fill="#D4A574" fontSize="1.8">10 m</text>
          </g>

          {/* Title */}
          <text x={50} y={-2.5} textAnchor="middle" fill="#D4A574" fontSize="2" fontWeight="bold" letterSpacing="0.3">
            1 HECTARE LOT — SITE PLAN
          </text>
        </svg>

        {/* Hover tooltip */}
        <AnimatePresence>
          {hoveredDome && !selectedDome && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="absolute bottom-3 left-3 right-3 bg-card/95 backdrop-blur-sm border border-border rounded-sm p-3"
            >
              {(() => {
                const d = getDomeById(hoveredDome);
                if (!d) return null;
                return (
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sandstone font-mono text-xs">{d.id}</span>
                      <span className="text-foreground font-display text-sm ml-2">{d.label}</span>
                    </div>
                    <div className="text-right font-mono text-xs text-muted-foreground">
                      {d.diameter}m dia · {d.floorArea} m² · {d.height}m tall
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 justify-center text-xs font-mono text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full border-2" style={{ borderColor: '#C2703E', backgroundColor: 'rgba(194,112,62,0.3)' }} />
          9m Large
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full border-2" style={{ borderColor: '#D4A574', backgroundColor: 'rgba(212,165,116,0.3)' }} />
          6m Medium
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full border-2" style={{ borderColor: '#A89279', backgroundColor: 'rgba(168,146,121,0.3)' }} />
          3m Small
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-6 border-t border-dashed" style={{ borderColor: '#D4A574' }} />
          Lot Boundary
        </div>
      </div>
    </div>
  );
}
