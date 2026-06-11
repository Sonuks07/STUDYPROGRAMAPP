import { View, Text, StyleSheet } from "react-native";

export default function DetailsScreen({ route }) {
  const { university } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{university.university}</Text>

        <Text style={styles.heading}>Country</Text>
        <Text style={styles.value}> {university.flag} {university.country}</Text>

        <Text style={styles.heading}>Description</Text>
        <Text style={styles.value}>{university.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 20,
  },

  heading: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2563EB",
    marginTop: 12,
  },

  value: {
    fontSize: 16,
    color: "#555",
    marginTop: 5,
    lineHeight: 24,
  },
});