import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { AuthContext } from "../../context/AuthContext";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen({ navigation }) {
  const { auth, logout } = useContext(AuthContext);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Welcome, {auth?.user?.name}</Text>
      <Text style={styles.subtitle}>Customer Center</Text>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Products")}>
        <Ionicons name="bag-outline" size={32} color="#3b82f6" />
        <Text style={styles.cardTitle}>Explore Products</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Orders")}>
        <Ionicons name="receipt-outline" size={32} color="#3b82f6" />
        <Text style={styles.cardTitle}>Your Orders</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Support")}>
        <Ionicons name="help-buoy-outline" size={32} color="#3b82f6" />
        <Text style={styles.cardTitle}>Support</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  title: { color: "#fff", fontSize: 24, fontWeight: "700", marginTop: 12 },
  subtitle: { color: "#9ca3af", marginBottom: 24 },
  card: {
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardTitle: { color: "#fff", fontSize: 18, fontWeight: "600" },
  logoutBtn: {
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  logoutText: { textAlign: "center", color: "#fff", fontWeight: "700" },
});
