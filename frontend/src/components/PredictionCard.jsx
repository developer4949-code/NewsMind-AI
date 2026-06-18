function PredictionCard({ result, selectedModel, modelDescription }) {
  if (!result) {
    return (
      <aside className="result-card card empty-result">
        <span className="section-kicker">Prediction Result</span>
        <h2>Ready for analysis</h2>
        <p>
          Paste an article, choose an architecture, and run a prediction to see
          the category and model confidence here.
        </p>
      </aside>
    );
  }

  return (
    <aside className="result-card card" aria-live="polite">
      <span className="section-kicker">Prediction Result</span>
      <div className="prediction-badge">{result.prediction}</div>

      <dl className="prediction-details">
        <div>
          <dt>Category</dt>
          <dd>{result.prediction}</dd>
        </div>
        <div>
          <dt>Confidence</dt>
          <dd>{Number(result.confidence).toFixed(2)}%</dd>
        </div>
        <div>
          <dt>Selected Model</dt>
          <dd>{selectedModel}</dd>
        </div>
      </dl>

      <p className="model-summary">{modelDescription}</p>
    </aside>
  );
}

export default PredictionCard;
