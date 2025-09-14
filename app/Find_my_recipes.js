import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../screens/HomeScreen";
import RecipeDetailScreen from "../screens/RecipeDetailScreen";
import FavoritesScreen from "../screens/FavoritesScreen";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Recipes" }} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} options={{ title: "Recipe Detail" }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    
      <Tab.Navigator>
        <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: "Home", headerShown: false }} />
        <Tab.Screen name="Favorites" component={FavoritesScreen} />
      </Tab.Navigator>
   
  );
}
