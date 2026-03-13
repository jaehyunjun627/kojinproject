import { useEffect, useMemo, useRef, useState } from "react";
import InputSquare from "../components/InputSquare";
import ScorePanel from "../components/ScorePanel";
import WordShow from "../components/WordShow";
import { WORDS } from "../data/words/index.js";
import "./Game2.css";

const GOAL_CELLS = 50;
const FINISH_DELAY_MS = 0;
const createWordQueue = () =>
  [...WORDS].sort(() => Math.random() - 0.5);

function Game2({ onExit, onFinish }) {
  const [currentWord, setCurrentWord] = useState("");
  const [filledCells, setFilledCells] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCleared, setIsCleared] = useState(false);
  const wordQueueRef = useRef([]);

  const getNextWord = () => wordQueueRef.current.shift() ?? "";

  const gridCells = useMemo(
    () => Array.from({ length: GOAL_CELLS }, (_, index) => index < filledCells),
    [filledCells],
  );

  const panelItems = useMemo(
    () => [
      { label: "진행도", value: `${filledCells} / ${GOAL_CELLS}` },
      { label: "경과 시간", value: `${elapsedSeconds}초` },
      { label: "예상 점수", value: Math.max(0, GOAL_CELLS * 5 - elapsedSeconds) },
    ],
    [elapsedSeconds, filledCells],
  );

  const startGame = () => {
    wordQueueRef.current = createWordQueue();
    setFilledCells(0);
    setElapsedSeconds(0);
    setIsCleared(false);
    setCurrentWord(getNextWord());
    setIsPlaying(true);
  };

  const finishGame = (nextFilledCells) => {
    const finalScore = Math.max(50, nextFilledCells * 5 - elapsedSeconds);
    setIsPlaying(false);
    setIsCleared(true);

    window.setTimeout(() => {
      setCurrentWord("");
      setIsCleared(false);
      onFinish({
        gameId: "game2",
        title: "게임 2",
        score: finalScore,
      });
    }, FINISH_DELAY_MS);
  };

  const handleSubmit = (inputValue) => {
    if (!isPlaying || inputValue !== currentWord) {
      return;
    }

    const nextFilledCells = Math.min(GOAL_CELLS, filledCells + currentWord.length);
    setFilledCells(nextFilledCells);

    if (nextFilledCells >= GOAL_CELLS) {
      finishGame(nextFilledCells);
      return;
    }

    const nextWord = getNextWord();
    if (!nextWord) {
      finishGame(nextFilledCells);
      return;
    }

    setCurrentWord(nextWord);
  };

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isPlaying]);

  return (
    <section className="screen">
      <div className="screen__header">
        <div>
          <p className="eyebrow">Game 2</p>
          <h1>벽 채우기 게임</h1>
          <p className="screen__description">
            단어를 입력할 때마다 벽이 채워집니다. 50칸을 모두 채우면 밝은 노란색으로
            반짝이며 종료됩니다.
          </p>
        </div>
        <button type="button" className="button button--ghost" onClick={onExit}>
          메인으로
        </button>
      </div>

      <ScorePanel items={panelItems} />

      {!isPlaying ? (
        <div className="card card--center game2-card">
          <p>보드를 모두 채워보세요.</p>
          <button type="button" className="button" onClick={startGame}>
            START!
          </button>
        </div>
      ) : (
        <div className="game2-layout">
          <div className="card card--play game2-card">
            <WordShow gameType="game2" word={currentWord} />
            <InputSquare onSubmit={handleSubmit} disabled={isCleared} />
          </div>

          <div className={`grid-board${isCleared ? " is-cleared" : ""}`}>
            {gridCells.map((isFilled, index) => (
              <div
                className={`grid-board__cell${isFilled ? " is-filled" : ""}`}
                key={index}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Game2;
