import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3333", // URL futura do backend
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para injetar o token automaticamente nas requisições futuras
api.interceptors.request.use((config) => {
  const sessionData = localStorage.getItem("dollhouse.session");
  if (sessionData) {
    const session = JSON.parse(sessionData);
    if (session?.token) {
      config.headers.Authorization = `Bearer ${session.token}`;
    }
  }
  return config;
});