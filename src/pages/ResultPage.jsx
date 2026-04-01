/**
 * 결과 화면
 * @param {{ result: object, onHome: () => void, onRetry: () => void, onRetryWrong: () => void }} props
 */
export default function ResultPage({ result, onHome, onRetry, onRetryWrong }) {
  const { correct, total, wrong } = result
  const pct = Math.round((correct / total) * 100)

  const emoji = pct === 100 ? '🎉' : pct >= 80 ? '👍' : pct >= 60 ? '😅' : '📚'

  return (
    <div className="result">
      <p style={{ fontSize: 48, marginBottom: 8 }}>{emoji}</p>
      <p className="result-score">{pct}%</p>
      <p className="result-label">{total}문제 중 {correct}개 정답</p>

      <div className="result-btns">
        {wrong.length > 0 && (
          <button className="btn btn-danger" onClick={onRetryWrong}>
            틀린 {wrong.length}문제 다시 풀기
          </button>
        )}
        <button className="btn btn-primary" onClick={onRetry}>처음부터 다시</button>
        <button className="btn btn-outline" onClick={onHome}>홈으로</button>
      </div>

      {wrong.length > 0 && (
        <div className="wrong-list">
          <p className="section-title" style={{ marginTop: 32, marginBottom: 12 }}>틀린 문제 목록</p>
          {wrong.map(card => (
            <div key={card.id} className="wrong-item">
              <p className="term">{card.question}</p>
              <p className="def">{card.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
