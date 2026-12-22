import subjects from '../data/questions.js'
import { SubjectIcon } from './Icons.jsx'

function StartMenu({ onSelect }) {
  return (
    <main className="layout">
      <section>
        <h1 className="title">
          Welcome to the <strong>Frontend Quiz!</strong>
        </h1>
        <p className="hint">Pick a subject to get started.</p>
      </section>

      <ul className="options">
        {subjects.map((subject) => (
          <li key={subject.id}>
            <button className="option" onClick={() => onSelect(subject)}>
              <span className="icon-box" style={{ background: subject.color }}>
                <SubjectIcon id={subject.id} />
              </span>
              <span className="option-text">{subject.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default StartMenu
