import { SubjectIcon } from './Icons.jsx'

function Result({ subject, score, onRestart }) {
  const total = subject.questions.length

  return (
    <main className="layout">
      <section>
        <h1 className="title">
          Quiz completed <strong>You scored...</strong>
        </h1>
      </section>

      <div>
        <div className="score-card">
          <div className="header-subject">
            <span className="icon-box" style={{ background: subject.color }}>
              <SubjectIcon id={subject.id} />
            </span>
            <span>{subject.title}</span>
          </div>
          <p className="score">{score}</p>
          <p className="hint">out of {total}</p>
        </div>

        <button className="btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </main>
  )
}

export default Result
