import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { summarizeMovie } from "../utils/api";

export default function DetailsScreen({ route }: any) {
  const { movie } = route.params;
  const [summary, setSummary] = useState("");

  useEffect(() => {
    const fetchSummary = async () => {
      if (movie.overview) {
        const res = await summarizeMovie(movie.overview);
        setSummary(res);
      }
    };
    fetchSummary();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {movie.poster_path && (
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
          style={styles.image}
        />
      )}
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.date}>{movie.release_date}</Text>
      <Text style={styles.overview}>{movie.overview}</Text>
      <Text style={styles.summaryTitle}>Resumen por IA:</Text>
      <Text style={styles.summary}>{summary}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 15 },
  image: { width: "100%", height: 400, borderRadius: 12, marginBottom: 10 },
  title: { fontSize: 22, fontWeight: "bold", color: "white" },
  date: { fontSize: 14, color: "gray", marginBottom: 10 },
  overview: { fontSize: 16, color: "#ccc", marginBottom: 20 },
  summaryTitle: { fontSize: 18, fontWeight: "bold", color: "white" },
  summary: { fontSize: 16, color: "#ccc" },
});
