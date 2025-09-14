import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadFavorites = async () => {
      const favs = JSON.parse(await AsyncStorage.getItem("favorites")) || [];
      setFavorites(favs);
    };
    loadFavorites();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Favorites ❤️</Text>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  card: { backgroundColor: "#f8f8f8", borderRadius: 10, padding: 10, marginBottom: 10 },
  image: { width: "100%", height: 120, borderRadius: 10 },
  title: { fontSize: 16, fontWeight: "bold" },
});
