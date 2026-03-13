import "./WordShow.css";

function WordShow({ word, gameType, status = "default", style }) {
  const className = ["word-show", `word-show--${gameType}`, `is-${status}`].join(
    " ",
  );

  return (
    <div className={className} style={style}>
      {word}
    </div>
  );
}

export default WordShow;
