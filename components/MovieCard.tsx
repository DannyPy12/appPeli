import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

type Props = {
  movie: any;
  onPress: () => void;
};

export default function MovieCard({ movie, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {movie.poster_path && (
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w200${movie.poster_path}` }}
          style={styles.image}
        />
      )}
      <View style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.date}>{movie.release_date}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginVertical: 8,
    backgroundColor: "#222",
    borderRadius: 8,
    overflow: "hidden",
  },
  image: { width: 100, height: 150 },
  info: { flex: 1, padding: 10 },
  title: { fontSize: 16, fontWeight: "bold", color: "white" },
  date: { fontSize: 12, color: "gray" },
});
