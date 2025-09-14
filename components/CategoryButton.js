import { Text, TouchableOpacity, StyleSheet } from "react-native";

export default function CategoryButton({ label, active, onPress }) {
  return (
    <TouchableOpacity style={[styles.button, active && styles.active]} onPress={onPress}>
      <Text style={[styles.text, active && styles.activeText]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { marginRight: 10, padding: 8, borderRadius: 20, backgroundColor: "#eee" },
  active: { backgroundColor: "#ff7043" },
  text: { color: "#333" },
  activeText: { color: "#fff" },
});
