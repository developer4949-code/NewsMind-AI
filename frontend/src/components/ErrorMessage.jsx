function ErrorMessage({ message, onDismiss }) {
  if (!message) {
    return null;
  }

  return (
    <div className="error-message" role="alert">
      <div>
        <strong>Something needs attention</strong>
        <p>{message}</p>
      </div>
      {onDismiss && (
        <button type="button" className="dismiss-button" onClick={onDismiss}>
          Dismiss
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
