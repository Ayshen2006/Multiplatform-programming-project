// Mövzu ikonları və kiçik köməkçi ikonlar (sadə SVG)

export function SubjectIcon({ id }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: '0 0 28 28',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (id === 'html') {
    return (
      <svg {...common} style={{ color: '#FF7E35' }}>
        <path d="M10 8 4 14l6 6" />
        <path d="m18 8 6 6-6 6" />
      </svg>
    )
  }
  if (id === 'css') {
    return (
      <svg {...common} style={{ color: '#26D782' }}>
        <path d="M11 5c-3 0-3 2-3 4s0 3-3 5c3 2 3 3 3 5s0 4 3 4" />
        <path d="M17 5c3 0 3 2 3 4s0 3 3 5c-3 2-3 3-3 5s0 4-3 4" />
      </svg>
    )
  }
  if (id === 'javascript') {
    return (
      <svg {...common} style={{ color: '#306CFF' }}>
        <path d="M13 6v11a3 3 0 0 1-6 0" />
        <path d="M24 9c-1-1.5-5-1.8-5 1s5 2 5 5-4.5 3.5-6 1.5" />
      </svg>
    )
  }
  // accessibility
  return (
    <svg {...common} style={{ color: '#A729F5' }}>
      <circle cx="14" cy="6" r="2" />
      <path d="M5 10c6 2 12 2 18 0" />
      <path d="M14 11v6" />
      <path d="m10 24 4-7 4 7" />
    </svg>
  )
}

export function CorrectIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#26D782" />
      <path d="m10 16.5 4 4 8-9" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function WrongIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#EE5454" />
      <path d="m11 11 10 10m0-10L11 21" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

export function MoonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" />
    </svg>
  )
}
