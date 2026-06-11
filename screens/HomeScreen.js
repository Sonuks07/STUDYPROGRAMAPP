import { View, FlatList, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
import universities from "../data/universities";
import UniversityCard from "../components/UniversityCard";

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const filteredUniversities = universities.filter((item) =>
    item.university.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="🔍 Search University..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filteredUniversities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <UniversityCard
            university={item}
            onPress={() =>
              navigation.navigate("Details", {
                university: item,
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f5f5",
  },
  searchInput: {
    backgroundColor: "#fff",
    height: 48,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },
  description: {
    fontSize: 15,
    color: "#666",
    lineHeight: 24,
  },
});