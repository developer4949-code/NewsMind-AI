import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import Header from "../components/Header";
import NewsForm from "../components/NewsForm";
import PredictionCard from "../components/PredictionCard";
import { getModels, predictNews } from "../services/api";

const FALLBACK_MODELS = ["ANN", "RNN", "LSTM", "GRU", "ATTENTION"];

const MODEL_DESCRIPTIONS = {
  ANN: "Artificial Neural Network",
  RNN: "Recurrent Neural Network",
  LSTM: "Long Short-Term Memory",
  GRU: "Gated Recurrent Unit",
  ATTENTION: "BiLSTM with Attention",
};

const getFriendlyApiError = (error, fallbackMessage) => {
  if (error.code === "ECONNABORTED") {
    return "The API took too long to respond. Please try again in a moment.";
  }

  if (error.response) {
    return (
      error.response.data?.detail ||
      error.response.data?.message ||
      fallbackMessage
    );
  }

  if (error.request) {
    return "The backend is unavailable. Make sure FastAPI is running on http://localhost:8000.";
  }

  return error.message || fallbackMessage;
};

function HomePage() {
  const [text, setText] = useState("");
  const [models, setModels] = useState(FALLBACK_MODELS);
  const [selectedModel, setSelectedModel] = useState("ANN");
  const [prediction, setPrediction] = useState(null);
  const [isPredicting, setIsPredicting] = useState(false);
  const [isModelsLoading, setIsModelsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadModels = async () => {
      try {
        const availableModels = await getModels();

        if (!isMounted) {
          return;
        }

        setModels(availableModels);
        setSelectedModel((currentModel) =>
          availableModels.includes(currentModel)
            ? currentModel
            : availableModels[0] || "ANN"
        );
      } catch (apiError) {
        if (isMounted) {
          setError(getFriendlyApiError(apiError, "Unable to load models."));
        }
      } finally {
        if (isMounted) {
          setIsModelsLoading(false);
        }
      }
    };

    loadModels();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedText = text.trim();

    if (!trimmedText) {
      setError("Paste a news article before requesting a prediction.");
      setPrediction(null);
      return;
    }

    setError("");
    setIsPredicting(true);

    try {
      const result = await predictNews({
        text: trimmedText,
        model: selectedModel,
      });

      setPrediction(result);
    } catch (apiError) {
      setPrediction(null);
      setError(
        getFriendlyApiError(
          apiError,
          "Prediction failed. Please check the request and try again."
        )
      );
    } finally {
      setIsPredicting(false);
    }
  };

  const selectedDescription = MODEL_DESCRIPTIONS[selectedModel] || "";

  return (
    <main className="app-shell">
      <Header />

      <ErrorMessage message={error} onDismiss={() => setError("")} />

      <section className="dashboard-grid" aria-label="NewsMind AI dashboard">
        <NewsForm
          text={text}
          selectedModel={selectedModel}
          models={models}
          isLoading={isPredicting}
          isModelsLoading={isModelsLoading}
          modelDescriptions={MODEL_DESCRIPTIONS}
          onTextChange={setText}
          onModelChange={setSelectedModel}
          onSubmit={handleSubmit}
        />

        <PredictionCard
          result={prediction}
          selectedModel={selectedModel}
          modelDescription={selectedDescription}
        />
      </section>
    </main>
  );
}

export default HomePage;
