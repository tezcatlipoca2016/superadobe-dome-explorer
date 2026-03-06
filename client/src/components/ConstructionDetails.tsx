import { wallLayers, materials, constructionSteps } from '@/lib/domeData';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CROSS_SECTION_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310419663029268014/Fc7vDNid5GZLT5Rb68PKsM/cross-section-dome-R4EhdN459bJiRqLNUfnTpL.webp';
const CONSTRUCTION_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310419663029268014/Fc7vDNid5GZLT5Rb68PKsM/construction-detail-Mwkky5Cq8XtSLiDprGQrHv.webp';

export default function ConstructionDetails() {
  const [activeTab, setActiveTab] = useState<'wall' | 'materials' | 'sequence'>('wall');

  return (
    <div>
      {/* Tab selector */}
      <div className="flex border-b border-border mb-6">
        {[
          { key: 'wall' as const, label: 'Wall Assembly' },
          { key: 'materials' as const, label: 'Materials' },
          { key: 'sequence' as const, label: 'Build Sequence' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-3 text-sm font-mono transition-all relative ${
              activeTab === tab.key
                ? 'text-sandstone'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
            {activeTab === tab.key && (
              <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-sandstone" />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'wall' && (
          <motion.div key="wall" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Wall layers diagram */}
              <div className="bg-card border border-border rounded-sm p-5">
                <h4 className="font-display text-lg text-foreground mb-4">Wall Assembly Layers</h4>
                <div className="space-y-0">
                  {wallLayers.map((layer, i) => (
                    <div key={i} className="flex items-stretch border-b border-border/30 last:border-0">
                      <div className="w-16 flex-shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: layer.color, minHeight: Math.max(layer.thickness * 1.2, 32) }}>
                        <span className="text-[10px] font-mono text-earth-dark font-bold">{layer.thickness}cm</span>
                      </div>
                      <div className="p-3 flex-1">
                        <div className="text-sm font-semibold text-foreground">{layer.name}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{layer.material}</div>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center border-t border-sandstone/30 pt-2 mt-2">
                    <div className="w-16 flex-shrink-0 text-center">
                      <span className="text-sm font-mono font-bold text-sandstone">51cm</span>
                    </div>
                    <div className="p-2 text-sm font-mono text-sandstone">Total Wall Thickness</div>
                  </div>
                </div>
              </div>

              {/* Cross section image */}
              <div className="space-y-4">
                <img
                  src={CROSS_SECTION_IMG}
                  alt="Dome cross-section showing catenary curve, earthbag courses, and foundation"
                  className="w-full rounded-sm border border-border"
                />
                <div className="bg-card border border-border rounded-sm p-4">
                  <h4 className="font-display text-base text-foreground mb-2">Structural Principle</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    The catenary curve channels all loads in pure compression. Barbed wire between courses provides
                    tensile reinforcement against lateral forces. This system withstands twice the load that would
                    crush a conventional pitched-roof house.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'materials' && (
          <motion.div key="materials" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="overflow-x-auto border border-border rounded-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-secondary/50 border-b border-border">
                      <th className="text-left p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">Material</th>
                      <th className="text-right p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">Quantity</th>
                      <th className="text-left p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {materials.map((m, i) => (
                      <tr key={i} className={`border-b border-border/50 ${i % 2 === 0 ? '' : 'bg-secondary/10'}`}>
                        <td className="p-3 text-foreground">{m.name}</td>
                        <td className="p-3 text-right font-mono text-sandstone">{m.quantity}</td>
                        <td className="p-3 text-muted-foreground text-xs hidden sm:table-cell">{m.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <img
                  src={CONSTRUCTION_IMG}
                  alt="SuperAdobe earthbag construction showing tamping and barbed wire"
                  className="w-full rounded-sm border border-border"
                />
                <p className="text-xs text-muted-foreground mt-3 font-mono">
                  Earthbag tubes filled with moistened earth, tamped in place with barbed wire between courses.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'sequence' && (
          <motion.div key="sequence" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="space-y-0">
              {constructionSteps.map((step, i) => (
                <div key={i} className="flex gap-4 group">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-secondary border-2 border-sandstone/50 flex items-center justify-center
                      group-hover:border-sandstone group-hover:bg-sandstone/20 transition-all">
                      <span className="text-xs font-mono text-sandstone font-bold">{step.step}</span>
                    </div>
                    {i < constructionSteps.length - 1 && (
                      <div className="w-px flex-1 bg-border min-h-[2rem]" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pb-6 pt-1">
                    <h4 className="font-display text-base text-foreground">{step.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
