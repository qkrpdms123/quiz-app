import { useState } from 'react'
import HomePage from './pages/HomePage'
import QuizPage from './pages/QuizPage'
import ResultPage from './pages/ResultPage'
import './styles/index.css'

/**
 * 앱 루트 컴포넌트
 * screen: 'home' | 'quiz' | 'result'
 */
export default function App() {
  const [screen, setScreen] = useState('home')
  const [quizConfig, setQuizConfig] = useState(null)
  const [quizResult, setQuizResult] = useState(null)

  /** @param {{ categories: string[], mode: string, wrongOnly: boolean }} config */
  function startQuiz(config) {
    setQuizConfig(config)
    setScreen('quiz')
  }

  /** @param {{ correct: number, total: number, wrong: object[] }} result */
  function finishQuiz(result) {
    setQuizResult(result)
    setScreen('result')
  }

  return (
    <div className="app">
      {screen === 'home' && <HomePage onStart={startQuiz} />}
      {screen === 'quiz' && (
        <QuizPage
          config={quizConfig}
          onFinish={finishQuiz}
          onHome={() => setScreen('home')}
        />
      )}
      {screen === 'result' && (
        <ResultPage
          result={quizResult}
          onHome={() => setScreen('home')}
          onRetry={() => startQuiz(quizConfig)}
          onRetryWrong={() =>
            startQuiz({
              ...quizConfig,
              wrongOnly: true,
              wrongIds: quizResult.wrong.map(w => w.id),
            })
          }
        />
      )}
    </div>
  )
}
