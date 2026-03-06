import { domes, stats } from '@/lib/domeData';
import { useState } from 'react';

export default function DomeScheduleTable() {
  const [sortBy, setSortBy] = useState<'id' | 'diameter' | 'area'>('id');
  const [filterSize, setFilterSize] = useState<number | null>(null);

  const sorted = [...domes]
    .filter(d => filterSize === null || d.diameter === filterSize)
    .sort((a, b) => {
      if (sortBy === 'diameter') return b.diameter - a.diameter;
      if (sortBy === 'area') return b.floorArea - a.floorArea;
      return a.id.localeCompare(b.id, undefined, { numeric: true });
    });

  return (
    <div>
      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Domes', value: stats.totalDomes },
          { label: 'Floor Area', value: `${stats.totalFloorArea} m²` },
          { label: 'Passageways', value: stats.passageways },
          { label: 'Lot Size', value: '1 hectare' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-sm p-4 text-center">
            <div className="font-display text-2xl text-sandstone">{s.value}</div>
            <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <span className="text-xs font-mono text-muted-foreground self-center mr-1">Filter:</span>
        {[null, 3, 6, 9].map(size => (
          <button
            key={String(size)}
            onClick={() => setFilterSize(filterSize === size ? null : size)}
            className={`px-3 py-1 rounded-sm text-xs font-mono transition-all ${
              filterSize === size
                ? 'bg-sandstone text-earth-dark'
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
            }`}
          >
            {size === null ? 'All' : `${size}m`}
          </button>
        ))}
        <span className="text-xs font-mono text-muted-foreground self-center ml-auto mr-1">Sort:</span>
        {(['id', 'diameter', 'area'] as const).map(s => (
          <button
            key={s}
            onClick={() => setSortBy(s)}
            className={`px-3 py-1 rounded-sm text-xs font-mono transition-all ${
              sortBy === s
                ? 'bg-terracotta/20 text-terracotta border border-terracotta/30'
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
            }`}
          >
            {s === 'id' ? 'ID' : s === 'diameter' ? 'Size' : 'Area'}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-border rounded-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-secondary/50 border-b border-border">
              <th className="text-left p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">ID</th>
              <th className="text-left p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">Function</th>
              <th className="text-center p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">Dia</th>
              <th className="text-center p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">Height</th>
              <th className="text-center p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">Area</th>
              <th className="text-center p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Volume</th>
              <th className="text-left p-3 font-mono text-xs text-muted-foreground uppercase tracking-wider hidden md:table-cell">Cluster</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((d, i) => (
              <tr key={d.id} className={`border-b border-border/50 hover:bg-secondary/30 transition-colors ${i % 2 === 0 ? '' : 'bg-secondary/10'}`}>
                <td className="p-3 font-mono text-sandstone font-semibold">{d.id}</td>
                <td className="p-3 text-foreground">{d.label}</td>
                <td className="p-3 text-center font-mono">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                    {d.diameter}m
                  </span>
                </td>
                <td className="p-3 text-center font-mono text-muted-foreground">{d.height}m</td>
                <td className="p-3 text-center font-mono">{d.floorArea} m²</td>
                <td className="p-3 text-center font-mono text-muted-foreground hidden sm:table-cell">{d.volume} m³</td>
                <td className="p-3 font-mono text-xs text-muted-foreground hidden md:table-cell">{d.cluster}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-secondary/50 border-t border-border">
              <td className="p-3 font-mono font-bold text-sandstone" colSpan={2}>TOTAL ({sorted.length} domes)</td>
              <td className="p-3 text-center font-mono">—</td>
              <td className="p-3 text-center font-mono">—</td>
              <td className="p-3 text-center font-mono font-bold text-sandstone">
                {Math.round(sorted.reduce((s, d) => s + d.floorArea, 0) * 10) / 10} m²
              </td>
              <td className="p-3 text-center font-mono text-muted-foreground hidden sm:table-cell">
                {Math.round(sorted.reduce((s, d) => s + d.volume, 0) * 10) / 10} m³
              </td>
              <td className="p-3 hidden md:table-cell" />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
