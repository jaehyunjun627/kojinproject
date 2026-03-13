import "./MainPage.css";

function MainPage({ bestScores, lastResult, onSelectGame }) {
  return (
    <section className="screen">
      <div className="hero">
        <p className="eyebrow">Typing Project</p>
        <h1>타자연습 게-무</h1>
        <p className="screen__description">
        타자를 빠르게 쳐보세용
        </p>
      </div>

      <div className="summary-strip main-summary">
        <div className="summary-strip__item">
          <span>단어 막기 최고 점수</span>
          <strong>{bestScores.game1 ?? "-"}</strong>
        </div>
        <div className="summary-strip__item">
          <span>벽 채우기 최고 점수</span>
          <strong>{bestScores.game2 ?? "-"}</strong>
        </div>
        <div className="summary-strip__item">
          <span>최근 게임</span>
          <strong>
            {lastResult.gameId
              ? `${lastResult.title} · ${lastResult.score}점`
              : "플레이 기록 없음"}
          </strong>
        </div>
      </div>

      <div className="game-grid">
        <article className="card game-card">
          <p className="eyebrow">Game 1</p>
          <h2>단어 막기</h2>
          <p>떨어지는 단어를 막으세요! 단어는 점점 빨라집니다.</p>
          <button type="button" className="button" onClick={() => onSelectGame("game1")}>
            게임 1 시작
          </button>
        </article>

        <article className="card game-card">
          <p className="eyebrow">Game 2</p>
          <h2>벽 채우기</h2>
          <p>50칸 벽을 빠르게 채우는 게임입니다.</p>
          <button type="button" className="button" onClick={() => onSelectGame("game2")}>
            게임 2 시작
          </button>
        </article>
      </div>
    </section>
  );
}

export default MainPage;
