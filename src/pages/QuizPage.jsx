import { useState, useMemo } from 'react'
import keywords from '../data/keywords.json'

/**
 * 퀴즈 진행 화면
 * @param {{ config: object, onFinish: (result: object) => void, onHome: () => void }} props
 */
export default function QuizPage({ config, onFinish, onHome }) {
  const cards = useMemo(() => buildCards(config), [config])
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [wrong, setWrong] = useState([])

  const card = cards[index]
  const isLast = index === cards.length - 1

  function judge(correct) {
    const nextWrong = correct ? wrong : [...wrong, card]
    if (isLast) {
      saveWrong(nextWrong.map(c => c.id))
      onFinish({ correct: cards.length - nextWrong.length, total: cards.length, wrong: nextWrong })
    } else {
      setWrong(nextWrong)
      setIndex(i => i + 1)
      setRevealed(false)
    }
  }

  return (
    <div className="quiz">
      <div className="quiz-header">
        <span className="quiz-meta"><strong>{index + 1}</strong> / {cards.length}</span>
        <button className="btn btn-outline" style={{ padding: '6px 14px', fontSize: '13px' }} onClick={onHome}>나가기</button>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${((index) / cards.length) * 100}%` }} />
      </div>

      <div className="quiz-card">
        <span className="quiz-tag">{card.category} · {card.subcategory}</span>
        <p className="quiz-question">{card.question}</p>
        {revealed && (
          <div className="quiz-answer-reveal">
            <p>{card.answer}</p>
          </div>
        )}
      </div>

      {!revealed ? (
        <button className="reveal-btn" onClick={() => setRevealed(true)}>
          답 확인하기
        </button>
      ) : (
        <div className="judge-btns">
          <button className="btn btn-outline" onClick={() => judge(false)}>
            틀렸어요
          </button>
          <button className="btn btn-primary" onClick={() => judge(true)}>
            맞았어요
          </button>
        </div>
      )}
    </div>
  )
}

/** config에 따라 퀴즈 카드 배열 생성 후 셔플 */
function buildCards(config) {
  let pool = config.wrongOnly
    ? keywords.filter(k => config.wrongIds.includes(k.id))
    : keywords.filter(k => config.categories.includes(k.category))

  return shuffle(pool).map(k => ({
    id: k.id,
    category: k.category,
    subcategory: k.subcategory,
    question: config.mode === 'term-to-def' ? k.term : k.definition,
    answer:   config.mode === 'term-to-def' ? k.definition : k.term,
  }))
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function saveWrong(ids) {
  localStorage.setItem('wrongIds', JSON.stringify(ids))
}
