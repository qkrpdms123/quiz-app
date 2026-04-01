import { useState } from 'react'
import keywords from '../data/keywords.json'

const ALL_CATEGORIES = [...new Set(keywords.map(k => k.category))]

/**
 * 홈 화면 - 카테고리/모드 선택 후 퀴즈 시작
 * @param {{ onStart: (config: object) => void }} props
 */
export default function HomePage({ onStart }) {
  const [selectedCats, setSelectedCats] = useState(new Set(ALL_CATEGORIES))
  const [mode, setMode] = useState('term-to-def') // 'term-to-def' | 'def-to-term'

  const wrongIds = getWrongIds()
  const wrongCount = wrongIds.length

  function toggleCat(cat) {
    setSelectedCats(prev => {
      const next = new Set(prev)
      next.has(cat) ? next.delete(cat) : next.add(cat)
      return next
    })
  }

  function handleStart() {
    if (selectedCats.size === 0) return
    onStart({ categories: [...selectedCats], mode, wrongOnly: false })
  }

  function handleWrongOnly() {
    onStart({ categories: [...selectedCats], mode, wrongOnly: true, wrongIds })
  }

  const totalSelected = keywords.filter(k => selectedCats.has(k.category)).length

  return (
    <div className="home">
      <h1>정처기 실기 퀴즈</h1>
      <p className="sub">2026년 1회 이론 압축 요약 기반 · 총 {keywords.length}문제</p>

      {wrongCount > 0 && (
        <div className="wrong-banner">
          <div>틀린 문제 <span>{wrongCount}개</span> 남아있어요</div>
          <button className="btn btn-danger" style={{ padding: '8px 16px', fontSize: '13px' }} onClick={handleWrongOnly}>
            오답 복습
          </button>
        </div>
      )}

      <div className="card" style={{ marginBottom: 16 }}>
        <p className="section-title">카테고리 선택</p>
        <div className="category-grid">
          {ALL_CATEGORIES.map(cat => (
            <label key={cat} className={`cat-chip ${selectedCats.has(cat) ? 'selected' : ''}`}>
              <input type="checkbox" checked={selectedCats.has(cat)} onChange={() => toggleCat(cat)} />
              {cat}
            </label>
          ))}
        </div>
        <p className="section-title">퀴즈 방향</p>
        <div className="mode-group">
          <button
            className={`mode-btn ${mode === 'term-to-def' ? 'active' : ''}`}
            onClick={() => setMode('term-to-def')}
          >
            용어 → 뜻
          </button>
          <button
            className={`mode-btn ${mode === 'def-to-term' ? 'active' : ''}`}
            onClick={() => setMode('def-to-term')}
          >
            뜻 → 용어
          </button>
        </div>
      </div>

      <button
        className="btn btn-primary"
        style={{ width: '100%', padding: '16px', fontSize: '16px' }}
        onClick={handleStart}
        disabled={selectedCats.size === 0}
      >
        시작하기 ({totalSelected}문제)
      </button>
    </div>
  )
}

/** localStorage에서 틀린 문제 ID 목록 반환 */
function getWrongIds() {
  try {
    return JSON.parse(localStorage.getItem('wrongIds') || '[]')
  } catch {
    return []
  }
}
