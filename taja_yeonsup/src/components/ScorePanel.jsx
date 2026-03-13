import "./ScorePanel.css";

function ScorePanel({ items }) {
  return (
    <div className="score-panel">
      {items.map((item) => (
        <div className="score-panel__item" key={item.label}>
          <span className="score-panel__label">{item.label}</span>
          <strong className="score-panel__value">{item.value}</strong>
        </div>
      ))}
    </div>
  );
}

export default ScorePanel;
