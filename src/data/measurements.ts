// Metric (including radial suffix), imperial and inner-tube ranges.
export function parseMeasure(measure: string): { ancho: string; perfil: string; rin: string } | null {
  const normalized = measure.toUpperCase().replace(/\s+/g, '').replace(/,/g, '.')
  const metric = normalized.match(/^(\d{2,3})[-/](\d{2,3})[-/R]+(\d{2})R?$/)
  if (metric) return { ancho: metric[1], perfil: metric[2], rin: metric[3] }

  const imperial = normalized.match(/^(\d+\.\d+)(?:-(\d+\.\d+))?[-/](\d{2})$/)
  if (imperial) return {
    ancho: imperial[2] ? `${imperial[1]}-${imperial[2]}` : imperial[1],
    perfil: '',
    rin: imperial[3],
  }
  return null
}

export function matchesMeasure(measure: string, ancho: string, perfil: string, rin: string): boolean {
  const parsed = parseMeasure(measure)
  return Boolean(parsed && (!ancho || parsed.ancho === ancho) &&
    (!perfil || parsed.perfil === perfil) && (!rin || parsed.rin === rin))
}

// Treat standard size notation as equivalent to the catalogue's hyphenated format.
export function searchMeasure(measure: string, query: string): boolean {
  const compact = (s: string) => s.toLowerCase().replace(/\s+/g, '').replace(/\//g, '-').replace(/,/g, '.')
  if (compact(measure).includes(compact(query))) return true
  const searched = parseMeasure(query)
  if (!searched) return false
  if (/r/i.test(query) && !/r/i.test(measure)) return false
  return matchesMeasure(measure, searched.ancho, searched.perfil, searched.rin)
}
