import {
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
} from "react";
import InputSquare from "../components/InputSquare";
import ScorePanel from "../components/ScorePanel";
import WordShow from "../components/WordShow";
import explosionGif from "../assets/explotion-explode.gif";
import { WORDS } from "../data/words/index.js";
import "./Game1.css";

const EXPLOSION_CHANCE = 0.3;
const EXPLOSION_DURATION_MS = 650;

const createWordQueue = () =>
  [...WORDS].sort(() => Math.random() - 0.5);

function Game1({ onExit, onFinish }) {
  const [currentWord, setCurrentWord] = useState("");
  const [score, setScore] = useState(0);
  const [life, setLife] = useState(3);
  const [timeLimit, setTimeLimit] = useState(5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wordSequence, setWordSequence] = useState(0);
  const [inputResetKey, setInputResetKey] = useState(0);
  const [explosion, setExplosion] = useState(null);

  const stageRef = useRef(null);
  const wordRef = useRef(null);
  const explosionTimerRef = useRef(null);
  const wordQueueRef = useRef([]);

  const panelItems = useMemo(
    () => [
      { label: "점수", value: score },
      { label: "목숨", value: "♥".repeat(life) || "-" },
      { label: "제한 시간", value: `${timeLimit.toFixed(1)}초` },
    ],
    [life, score, timeLimit],
  );

  const getNextWord = () => wordQueueRef.current.shift() ?? "";

  const clearExplosion = () => {
    if (explosionTimerRef.current) {
      window.clearTimeout(explosionTimerRef.current);
      explosionTimerRef.current = null;
    }
    setExplosion(null);
  };

  const triggerExplosion = () => {
    const stageElement = stageRef.current;
    const wordElement = wordRef.current;

    if (!stageElement || !wordElement) {
      return;
    }

    const stageRect = stageElement.getBoundingClientRect();
    const wordRect = wordElement.getBoundingClientRect();

    clearExplosion();
    setExplosion({
      left: wordRect.left - stageRect.left + wordRect.width / 2,
      top: wordRect.top - stageRect.top + wordRect.height / 2,
    });

    explosionTimerRef.current = window.setTimeout(() => {
      setExplosion(null);
      explosionTimerRef.current = null;
    }, EXPLOSION_DURATION_MS);
  };

  const startGame = () => {
    wordQueueRef.current = createWordQueue();
    const firstWord = getNextWord();

    clearExplosion();
    setScore(0);
    setLife(3);
    setTimeLimit(5);
    setCurrentWord(firstWord);
    setWordSequence(1);
    setInputResetKey(0);
    setIsPlaying(true);
  };

  const finishGame = (finalScore) => {
    clearExplosion();
    setIsPlaying(false);
    setCurrentWord("");
    setWordSequence(0);
    onFinish({
      gameId: "game1",
      title: "게임 1",
      score: finalScore,
    });
  };

  const handleLifeExpired = useEffectEvent(() => {
    setLife((prevLife) => {
      const nextLife = prevLife - 1;

      if (nextLife <= 0) {
        finishGame(score);
        return 0;
      }

      const nextWord = getNextWord();
      if (!nextWord) {
        finishGame(score);
        return nextLife;
      }

      setInputResetKey((prev) => prev + 1);
      setCurrentWord(nextWord);
      setWordSequence((prev) => prev + 1);
      return nextLife;
    });
  });

  const handleSubmit = (inputValue) => {
    if (!isPlaying) {
      return;
    }

    if (inputValue === currentWord) {
      if (Math.random() < EXPLOSION_CHANCE) {
        triggerExplosion();
      }

      const nextScore = score + currentWord.length * 10;
      const nextWord = getNextWord();

      setScore(nextScore);
      setTimeLimit((prev) => Math.max(1.8, prev - 0.2));

      if (!nextWord) {
        finishGame(nextScore);
        return;
      }

      setCurrentWord(nextWord);
      setWordSequence((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (!isPlaying || !currentWord) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      handleLifeExpired();
    }, timeLimit * 1000);

    return () => window.clearTimeout(timer);
  }, [currentWord, isPlaying, timeLimit]);

  useEffect(() => () => clearExplosion(), []);

  return (
    <section className="screen">
      <div className="screen__header">
        <div>
          <p className="eyebrow">Game 1</p>
          <h1>단어 막기 게임</h1>
          <p className="screen__description">
            떨어지는 단어를 입력하세요. 단어가 점점 더 빠르게 내려옵니다.
          </p>
        </div>
        <button type="button" className="button button--ghost" onClick={onExit}>
          메인으로
        </button>
      </div>

      <ScorePanel items={panelItems} />

      {!isPlaying ? (
        <div className="card card--center game1-card">
          <p>READY?</p>
          <button type="button" className="button" onClick={startGame}>
            START!
          </button>
        </div>
      ) : (
        <div className="card card--play game1-card">
          <div className="game1-stage" ref={stageRef}>
            <div
              className="game1-word"
              key={wordSequence}
              ref={wordRef}
              style={{ "--fall-duration": `${timeLimit}s` }}
            >
              <WordShow gameType="game1" word={currentWord} />
            </div>

            {explosion && (
              <img
                className="game1-explosion"
                src={explosionGif}
                alt=""
                aria-hidden="true"
                style={{
                  left: `${explosion.left}px`,
                  top: `${explosion.top}px`,
                }}
              />
            )}
          </div>
          <InputSquare key={inputResetKey} onSubmit={handleSubmit} />
        </div>
      )}
    </section>
  );
}

export default Game1;
