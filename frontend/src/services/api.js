import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

const isValidPrediction = (data) =>
  data &&
  typeof data.prediction === "string" &&
  typeof data.confidence === "number";

export const getModels = async () => {
  const response = await apiClient.get("/models");

  if (!response.data || !Array.isArray(response.data.models)) {
    throw new Error("Invalid model list received from the API.");
  }

  return response.data.models;
};

export const predictNews = async ({ text, model }) => {
  const response = await apiClient.post("/predict", {
    text,
    model,
  });

  if (!isValidPrediction(response.data)) {
    throw new Error("Invalid prediction response received from the API.");
  }

  return response.data;
};

export default apiClient;
