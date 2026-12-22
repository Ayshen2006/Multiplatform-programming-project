import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import StartMenu from './components/StartMenu.jsx'
import Quiz from './components/Quiz.jsx'
import Result from './components/Result.jsx'

// ilk açılışda saxlanmış temanı, yoxdursa sistem temasını götürürük
function getInitialTheme() {
  const saved = localStorage.getItem('theme')
  if (saved) return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [subject, setSubject] = useState(null)   // seçilmiş mövzu
  const [score, setScore] = useState(null)       // null = quiz hələ bitməyib

  // tema dəyişəndə <html> elementinə yazırıq, CSS ondan oxuyur
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  function restart() {
    setSubject(null)
    setScore(null)
  }

  let screen
  if (!subject) {
    screen = <StartMenu onSelect={setSubject} />
  } else if (score === null) {
    screen = <Quiz subject={subject} onFinish={setScore} />
  } else {
    screen = <Result subject={subject} score={score} onRestart={restart} />
  }

  return (
    <div className="app">
      <Header subject={subject} theme={theme} onToggleTheme={toggleTheme} />
      {screen}
    </div>
  )
}

export default App
