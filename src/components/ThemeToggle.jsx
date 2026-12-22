import { SunIcon, MoonIcon } from './Icons.jsx'

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'

  return (
    <div className="theme-toggle">
      <SunIcon />
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode"
        className="switch"
        onClick={onToggle}
      >
        <span className="switch-knob" />
      </button>
      <MoonIcon />
    </div>
  )
}

export default ThemeToggle
