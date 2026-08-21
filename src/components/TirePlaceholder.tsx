interface TirePlaceholderProps {
  brand?: string
  model?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export default function TirePlaceholder({ brand, model, size = 'md', className = '' }: TirePlaceholderProps) {
  const sizes = { sm: 'h-32', md: 'h-48', lg: 'h-64', xl: 'h-80' }
  const tireSizes = { sm: 70, md: 100, lg: 130, xl: 160 }
  const r = tireSizes[size]

  return (
    <div className={`w-full ${sizes[size]} bg-surface flex items-center justify-center relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/50 to-zinc-950/80" />
      <svg
        viewBox={`0 0 ${r * 2.4} ${r * 2.4}`}
        width={r * 2.4}
        height={r * 2.4}
        className="relative z-10 opacity-30"
      >
        <g transform={`translate(${r * 1.2}, ${r * 1.2})`}>
          {/* Outer tire */}
          <circle r={r} fill="none" stroke="#555" strokeWidth={r * 0.18} />
          {/* Tread blocks */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i / 24) * 360
            const rad = (angle * Math.PI) / 180
            const inner = r * 0.82
            const outer = r * 1.08
            const x1 = Math.cos(rad) * inner
            const y1 = Math.sin(rad) * inner
            const x2 = Math.cos(rad) * outer
            const y2 = Math.sin(rad) * outer
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#444" strokeWidth={r * 0.06} />
          })}
          {/* Inner ring */}
          <circle r={r * 0.65} fill="none" stroke="#444" strokeWidth={r * 0.04} />
          {/* Rim spokes */}
          {[0, 60, 120, 180, 240, 300].map((angle) => {
            const rad = (angle * Math.PI) / 180
            const ri = r * 0.28
            const ro = r * 0.62
            return (
              <line
                key={angle}
                x1={Math.cos(rad) * ri}
                y1={Math.sin(rad) * ri}
                x2={Math.cos(rad) * ro}
                y2={Math.sin(rad) * ro}
                stroke="#555"
                strokeWidth={r * 0.07}
                strokeLinecap="round"
              />
            )
          })}
          {/* Rim outer ring */}
          <circle r={r * 0.63} fill="none" stroke="#555" strokeWidth={r * 0.03} />
          {/* Hub */}
          <circle r={r * 0.18} fill="#333" />
          <circle r={r * 0.1} fill="#444" />
          <circle r={r * 0.04} fill="#555" />
        </g>
      </svg>
      {(brand || model) && (
        <div className="absolute bottom-3 left-0 right-0 text-center">
          {brand && <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest leading-tight">{brand}</p>}
          {model && <p className="text-xs text-zinc-600 font-mono leading-tight">{model}</p>}
        </div>
      )}
      <div className="absolute top-2 right-2 text-xs text-zinc-600 font-mono">IMAGEN</div>
    </div>
  )
}
