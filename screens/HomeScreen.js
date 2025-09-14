import { useState, useEffect } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { searchRecipes } from "../utils/api";
import RecipeCard from "../components/RecipeCard";
import CategoryButton from "../components/CategoryButton";
import SearchBar from "../components/SearchBar";

const categories = ["pasta", "chicken", "salad", "dessert", "soup"];

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState("pasta");
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    loadRecipes(query);
  }, []);

  const loadRecipes = async (searchQuery) => {
    const data = await searchRecipes(searchQuery);
    setRecipes(data);
  };

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChange={setQuery} onSubmit={() => loadRecipes(query)} />

      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <CategoryButton
            key={cat}
            label={cat}
            active={query === cat}
            onPress={() => { setQuery(cat); loadRecipes(cat); }}
          />
        ))}
      </View>

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() => navigation.navigate("RecipeDetail", { id: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  categoryContainer: { flexDirection: "row", marginBottom: 10 },
});
