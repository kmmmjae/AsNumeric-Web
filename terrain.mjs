// The surface is a schematic illustration with three query markers.
const peaks = [
  { u: -.63, v: -.23, height: 103, spread: .12 },
  { u: .08, v: -.29, height: 204, spread: .15 },
  { u: .57, v: .27, height: 109, spread: .11 }
]

function point(u, v) {
  const hills = peaks.reduce((sum, p) => {
    const radius = (u - p.u)**2 + (v - p.v)**2
    return sum + p.height * Math.exp(-radius / p.spread)
  }, 0)
  const ripples = 13 * Math.sin(5*u + 3*v) * Math.cos(4*v - u)
  return [360 + u*285 + v*138, 296 + v*153 - u*46 - hills - ripples]
}

function meshLine(index, horizontal) {
  const line = []
  for (let i = 0; i <= 110; i++) {
    const t = i / 55 - 1
    const fixed = index / 34 - 1
    const xy = horizontal ? point(t, fixed) : point(fixed, t)
    line.push(xy.map(Math.round).join(','))
  }
  return '<path d="M' + line.join(' ') + '"/>'
}

export function terrain(labels) {
  const lines = Array.from({length: 69}, (_, index) =>
    meshLine(index, true) + meshLine(index, false)).join('')
  const markers = peaks.map(({u,v}, i) => {
    const [x,y] = point(u,v).map(Math.round)
    const offset = [70, 48, 79][i]
    const motion = `--delay:${i * 2.8}s;--rise:${(y - 300) * .05}px;--fall:${(300 - y) * .04}px`
    return `<g transform="translate(${x} ${y})">
      <g class="marker" style="${motion}">
        <path class="guide" d="M0 0V-${offset}" stroke="#214fea" stroke-dasharray="3 4" stroke-width="1.5"/>
        <circle class="pulse" r="14" fill="none" stroke="#214fea" stroke-width="1.5" opacity="0"/>
        <circle r="22" fill="#2557ff" opacity=".12"/>
        <circle r="14" fill="#fff" stroke="#214fea" stroke-width="1.2"/>
        <circle r="8" fill="#214fea"/>
        <g class="marker-label" transform="translate(0 -${offset})">
          <rect width="114" height="46" x="-57" y="-46" rx="7" fill="white" stroke="#cbd6f4" filter="url(#shadow)"/>
          <circle cx="-35" cy="-23" r="4.5" fill="#214fea"/>
          <text x="9" y="-23" dominant-baseline="central" text-anchor="middle" font-size="19" font-weight="600" fill="#192340">${labels[i]}</text>
        </g>
      </g>
    </g>`
  })
  return `<svg class="terrain" aria-hidden="true" viewBox="0 -70 720 550" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ink" x2="0" y2="1">
        <stop stop-color="#1646ed"/><stop offset=".54" stop-color="#3568fa"/>
        <stop offset="1" stop-color="#b6cbff"/>
      </linearGradient>
      <radialGradient id="fade">
        <stop offset=".48" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <mask id="edge"><ellipse cx="365" cy="257" rx="364" ry="245" fill="url(#fade)"/></mask>
      <pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="#9ab3ee"/>
      </pattern>
      <filter id="shadow" x="-40%" y="-80%" width="180%" height="280%">
        <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#19367c" flood-opacity=".09"/>
      </filter>
    </defs>
    <g mask="url(#edge)">
      <rect width="720" height="480" fill="url(#grid)" opacity=".55"/>
      <g class="surface" stroke="url(#ink)" fill="none" stroke-width=".94" stroke-linejoin="round">${lines}</g>
    </g>
    ${markers.join('')}
  </svg>`
}
