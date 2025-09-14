import { TextInput, StyleSheet } from "react-native";

export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Search recipes..."
      value={value}
      onChangeText={onChange}
      onSubmitEditing={onSubmit}
    />
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 10, marginBottom: 10 },
});
