import { useState } from "react";
import "./App.css";
import Game1 from "./pages/Game1";
import Game2 from "./pages/Game2";
import MainPage from "./pages/MainPage";
import Score from "./pages/Score";

const INITIAL_BEST_SCORES = {
  game1: null,
  game2: null,
};

function App() {
  const [screen, setScreen] = useState("main");
  const [lastResult, setLastResult] = useState({
    gameId: null,
    title: "",
    score: 0,
  });
  const [bestScores, setBestScores] = useState(INITIAL_BEST_SCORES);

  const handleNavigateToGame = (gameId) => {
    setScreen(gameId);
  };

  const handleGameEnd = ({ gameId, title, score }) => {
    setLastResult({ gameId, title, score });
    setBestScores((prev) => ({
      ...prev,
      [gameId]: prev[gameId] === null ? score : Math.max(prev[gameId], score),
    }));
    setScreen("score");
  };

  const handleRetry = () => {
    if (lastResult.gameId) {
      setScreen(lastResult.gameId);
    }
  };

  const handleGoHome = () => {
    setScreen("main");
  };

  let content = (
    <MainPage
      bestScores={bestScores}
      lastResult={lastResult}
      onSelectGame={handleNavigateToGame}
    />
  );

  if (screen === "game1") {
    content = <Game1 onFinish={handleGameEnd} onExit={handleGoHome} />;
  }

  if (screen === "game2") {
    content = <Game2 onFinish={handleGameEnd} onExit={handleGoHome} />;
  }

  if (screen === "score") {
    content = (
      <Score
        bestScores={bestScores}
        result={lastResult}
        onGoHome={handleGoHome}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <div className="app-shell">
      <div className="app-shell__stars" aria-hidden="true" />
      <div className="app-shell__grid" aria-hidden="true" />
      {content}
    </div>
  );
}

export default App;
