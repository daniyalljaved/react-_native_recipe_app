import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function RecipeCard({ recipe, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <Text style={styles.title}>{recipe.title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#f8f8f8", borderRadius: 10, padding: 10, marginBottom: 10 },
  image: { width: "100%", height: 150, borderRadius: 10 },
  title: { fontSize: 16, fontWeight: "bold", marginTop: 5 },
});
