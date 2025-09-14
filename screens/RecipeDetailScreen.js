import { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, Button, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getRecipeDetails } from "../utils/api";

export default function RecipeDetailScreen({ route }) {
  const { id } = route.params;
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const loadDetails = async () => {
      const data = await getRecipeDetails(id);
      setRecipe(data);
    };
    loadDetails();
  }, []);

  const addToFavorites = async () => {
    let favorites = JSON.parse(await AsyncStorage.getItem("favorites")) || [];
    favorites.push(recipe);
    await AsyncStorage.setItem("favorites", JSON.stringify(favorites));
    alert("Added to Favorites!");
  };

  if (!recipe) return <Text>Loading...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <Text style={styles.title}>{recipe.title}</Text>

      <Text style={styles.subtitle}>Ingredients:</Text>
      {recipe.extendedIngredients.map((ing, i) => (
        <Text key={i}>• {ing.original}</Text>
      ))}

      <Text style={styles.subtitle}>Instructions:</Text>
      <Text>{recipe.instructions || "No instructions provided."}</Text>

      <Button title="❤️ Add to Favorites" onPress={addToFavorites} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  image: { width: "100%", height: 200, borderRadius: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 10 },
  subtitle: { fontSize: 18, marginTop: 10, fontWeight: "600" },
});
