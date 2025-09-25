import axios from "axios";
import { Platform } from "react-native";

const TMDB_API_KEY = "f2073357ed5d1cc4401c7d050ac0d9ce";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

// Detecta si corre en web o en celular
// ⚠️ Cambia la IP por la tuya (192.168.x.x)
const LOCAL_PC_IP = "192.168.100.47";

const PROXY_URL =
  Platform.OS === "web"
    ? "http://localhost:3000/api/summarize"
    : `http://${LOCAL_PC_IP}:3000/api/summarize`;

// ======= Buscar películas en TMDB =======
export const searchMovies = async (query: string) => {
  try {
    const res = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      params: {
        api_key: TMDB_API_KEY,
        query,
        language: "es-MX",
      },
    });
    return res.data.results;
  } catch (err) {
    console.error("Error buscando películas:", err);
    return [];
  }
};

// ======= Generar resumen usando backend proxy =======
export const summarizeMovie = async (description: string) => {
  try {
    const res = await axios.post(PROXY_URL, { description });

    let text = res.data.choices[0].text.trim();

    // Limpia etiquetas raras tipo <|...|>
    text = text.replace(/<\|.*?\|>/g, "").trim();

    return text;
  } catch (err) {
    console.error("Error consultando LM Studio:", err);
    return "No se pudo generar el resumen.";
  }
};
