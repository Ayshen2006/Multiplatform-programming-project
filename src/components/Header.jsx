import ThemeToggle from './ThemeToggle.jsx'
import { SubjectIcon } from './Icons.jsx'

// subject yalnız quiz zamanı göstərilir, başlanğıc ekranda boş qalır
function Header({ subject, theme, onToggleTheme }) {
  return (
    <header className="header">
      {subject ? (
        <div className="header-subject">
          <span className="icon-box" style={{ background: subject.color }}>
            <SubjectIcon id={subject.id} />
          </span>
          <span>{subject.title}</span>
        </div>
      ) : (
        <div />
      )}

      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </header>
  )
}

export default Header
