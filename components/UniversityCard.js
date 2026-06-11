import { Text, StyleSheet, TouchableOpacity } from "react-native";

export default function UniversityCard({ university, onPress }) {
  return (

    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.title}>
        {university.university}
      </Text>

      <Text style={styles.country}>
        📍 {university.country}
      </Text>

      <Text style={styles.description} numberOfLines={2}>
        {university.description}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 18,
    marginBottom: 15,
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
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
  },

  country: {
    fontSize: 15,
    color: "#2563EB",
    marginVertical: 6,
    fontWeight: "600",
  },

  description: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
  },
});