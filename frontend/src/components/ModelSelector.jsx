function ModelSelector({
  models,
  selectedModel,
  description,
  isLoading,
  disabled,
  onChange,
}) {
  return (
    <div className="model-field">
      <label className="field-label" htmlFor="model-select">
        NLP model
      </label>
      <select
        id="model-select"
        className="model-select"
        value={selectedModel}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled || isLoading}
      >
        {models.map((model) => (
          <option value={model} key={model}>
            {model}
          </option>
        ))}
      </select>
      <p className="model-description">
        {isLoading ? "Loading available models..." : description}
      </p>
    </div>
  );
}

export default ModelSelector;
