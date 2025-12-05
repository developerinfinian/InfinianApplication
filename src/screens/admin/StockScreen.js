import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Alert,
  Image,
} from "react-native";
import client from "../../api/client";

export default function StockScreen() {
  const [alerts, setAlerts] = useState({
    critical: [],
    low: [],
    warning: [],
  });

const fetchAlerts = async () => {
  try {
    const res = await client.get("/api/products/low-stock");

    console.log("📦 LOW STOCK RESPONSE:", res.data);  // ← ADD THIS

    const grouped = res.data || {};

    setAlerts({
      critical: grouped.critical || [],
      low: grouped.low || [],
      warning: grouped.warning || [],
    });

  } catch (err) {
    console.log("Error:", err?.response?.data || err?.message);
  }
};


  useEffect(() => {
    fetchAlerts();
  }, []);

  const renderList = (title, color, list) =>
    list.length > 0 && (
      <>
        <Text style={[styles.sectionTitle, { color }]}>{title}</Text>

        <FlatList
          data={list}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{
                  uri:
                    item.imageUrl?.startsWith("data:")
                      ? item.imageUrl
                      : item.imageUrl
                      ? `data:image/jpeg;base64,${item.imageUrl}`
                      : "https://via.placeholder.com/80",
                }}
                style={styles.image}
              />

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.stock}>Stock: {item.stockQty}</Text>
                <Text style={styles.level}>Level: {item.alertLevel}</Text>
              </View>
            </View>
          )}
        />
      </>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Stock Alerts Dashboard</Text>

      {renderList("🔴 Critical (0 - 5)", "#ef4444", alerts.critical)}
      {renderList("🟠 Low (5 - 20)", "#fb923c", alerts.low)}
      {renderList("🟡 Warning (20 - 50)", "#facc15", alerts.warning)}

      {alerts.critical.length +
        alerts.low.length +
        alerts.warning.length === 0 && (
        <Text style={styles.safe}>🎉 All stock levels are safe!</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  header: { color: "#fff", fontSize: 22, fontWeight: "700" },

  sectionTitle: {
    marginTop: 18,
    marginBottom: 6,
    fontWeight: "700",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  image: { width: 55, height: 55, borderRadius: 8, marginRight: 10 },
  name: { color: "#fff", fontWeight: "700" },
  stock: { color: "#cbd5e1", fontSize: 12 },
  level: { color: "#94a3b8", fontSize: 11 },

  safe: {
    color: "#22c55e",
    marginTop: 40,
    fontSize: 16,
    textAlign: "center",
  },
});
