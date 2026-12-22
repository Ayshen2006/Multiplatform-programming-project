import { useState } from 'react'
import { CorrectIcon, WrongIcon } from './Icons.jsx'

const LETTERS = ['A', 'B', 'C', 'D']

function Quiz({ subject, onFinish }) {
  const [current, setCurrent] = useState(0)       // hazırkı sualın indeksi
  const [selected, setSelected] = useState(null)  // seçilən variantın indeksi
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)
  const [score, setScore] = useState(0)

  const total = subject.questions.length
  const question = subject.questions[current]
  const isLast = current === total - 1

  function handleSubmit() {
    // cavab seçilməyibsə xəta göstər
    if (selected === null) {
      setError(true)
      return
    }

    if (selected === question.answer) {
      setScore(score + 1)
    }
    setSubmitted(true)
  }

  function handleNext() {
    if (isLast) {
      onFinish(score)
      return
    }
    setCurrent(current + 1)
    setSelected(null)
    setSubmitted(false)
    setError(false)
  }

  function handleSelect(index) {
    setSelected(index)
    setError(false)
  }

  // hər variantın CSS klası: seçilib / düzgün / səhv
  function getOptionClass(index) {
    let cls = 'answer'
    if (!submitted && index === selected) cls += ' selected'
    if (submitted && index === question.answer) cls += ' correct'
    if (submitted && index === selected && index !== question.answer) cls += ' wrong'
    return cls
  }

  return (
    <main className="layout">
      <section>
        <p className="hint">
          Question {current + 1} of {total}
        </p>
        <h2 className="question">{question.question}</h2>

        <div
          className="progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={current + 1}
          aria-label="Quiz progress"
        >
          <div className="progress-bar" style={{ width: `${((current + 1) / total) * 100}%` }} />
        </div>
      </section>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          submitted ? handleNext() : handleSubmit()
        }}
      >
        <fieldset className="answers" disabled={submitted}>
          <legend className="sr-only">{question.question}</legend>

          {question.options.map((option, index) => (
            <label key={option} className={getOptionClass(index)}>
              <input
                type="radio"
                name="answer"
                className="sr-only"
                checked={selected === index}
                onChange={() => handleSelect(index)}
              />
              <span className="letter">{LETTERS[index]}</span>
              <span className="answer-text">{option}</span>

              {submitted && index === question.answer && <CorrectIcon />}
              {submitted && index === selected && index !== question.answer && <WrongIcon />}
            </label>
          ))}
        </fieldset>

        <button type="submit" className="btn">
          {!submitted ? 'Submit Answer' : isLast ? 'Finish Quiz' : 'Next Question'}
        </button>

        {error && (
          <p className="error" role="alert">
            <WrongIcon /> Please select an answer
          </p>
        )}
      </form>
    </main>
  )
}

export default Quiz
