import "./Score.css";

function Score({ bestScores, result, onGoHome, onRetry }) {
  const bestScore =
    result.gameId === "game1"
      ? bestScores.game1
      : result.gameId === "game2"
        ? bestScores.game2
        : null;

  return (
    <section className="screen">
      <div className="hero hero--compact">
        <p className="eyebrow">Score</p>
        <h1>GAME OVER!</h1>
        <p className="screen__description">
          Practice makes Perfect
        </p>
      </div>

      <div className="card score-card">
        <p className="score-card__label">플레이한 게임</p>
        <h2>{result.title || "기록 없음"}</h2>
        <p className="score-card__score">{result.score}점</p>
        <p className="score-card__best">최고 점수: {bestScore ?? "-"}</p>

        <div className="button-row">
          <button
            type="button"
            className="button"
            onClick={onRetry}
            disabled={!result.gameId}
          >
            다시하기
          </button>
          <button type="button" className="button button--ghost" onClick={onGoHome}>
            뒤로가기
          </button>
        </div>
      </div>
    </section>
  );
}

export default Score;
