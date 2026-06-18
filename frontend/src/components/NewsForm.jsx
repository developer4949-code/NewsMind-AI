import ModelSelector from "./ModelSelector";
import LoadingSpinner from "./LoadingSpinner";

function NewsForm({
  text,
  selectedModel,
  models,
  isLoading,
  isModelsLoading,
  modelDescriptions,
  onTextChange,
  onModelChange,
  onSubmit,
}) {
  const selectedDescription = modelDescriptions[selectedModel] || "";

  return (
    <form className="news-form card" onSubmit={onSubmit}>
      <div className="section-heading">
        <span className="section-kicker">Article Input</span>
        <h2>Analyze a news story</h2>
      </div>

      <label className="field-label" htmlFor="article-text">
        News article
      </label>
      <textarea
        id="article-text"
        className="article-textarea"
        placeholder="Paste news article here..."
        value={text}
        onChange={(event) => onTextChange(event.target.value)}
        disabled={isLoading}
      />

      <ModelSelector
        models={models}
        selectedModel={selectedModel}
        description={selectedDescription}
        isLoading={isModelsLoading}
        disabled={isLoading}
        onChange={onModelChange}
      />

      <button className="predict-button" type="submit" disabled={isLoading}>
        {isLoading ? "Predicting..." : "Predict Category"}
      </button>

      {isLoading && (
        <div className="inline-loading" role="status" aria-live="polite">
          <LoadingSpinner />
          <span>Analyzing article...</span>
        </div>
      )}
    </form>
  );
}

export default NewsForm;
