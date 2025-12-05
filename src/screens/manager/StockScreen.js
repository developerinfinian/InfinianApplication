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
    high: [],
    warning: [],
  });

  const fetchAlerts = async () => {
    try {
      const res = await client.get("/products/low-stock-alerts");
      setAlerts(res.data);

      if (res.data.critical.length > 0)
        Alert.alert("🚨 CRITICAL STOCK", "Some products are nearly out!");
      else if (res.data.high.length > 0)
        Alert.alert("🔥 Low Stock Warning", "Please restock important products!");
      else if (res.data.warning.length > 0)
        Alert.alert("⚠ Refill Soon", "Stock going down, take action.");
    } catch (err) {
      console.log("Stock Alert Error:", err?.message);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const renderProducts = (data, label, color) =>
    data.length > 0 && (
      <>
        <Text style={[styles.sectionTitle, { color }]}>{label}</Text>

        <FlatList
          data={data}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{
                  uri: item.imageUrl?.startsWith("data:")
                    ? item.imageUrl
                    : item.imageUrl
                    ? `data:image/jpeg;base64,${item.imageUrl}`
                    : "https://via.placeholder.com/80?text=No+Image",
                }}
                style={styles.image}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.stock}>Stock: {item.stockQty}</Text>
              </View>
            </View>
          )}
        />
      </>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Stock Alerts Dashboard</Text>

      {renderProducts(alerts.critical, "🔴 Critical (0-5)", "#ef4444")}
      {renderProducts(alerts.high, "🟠 Very Low (5-20)", "#fb923c")}
      {renderProducts(alerts.warning, "🟡 Low Stock (20-50)", "#facc15")}

      {(alerts.critical.length +
        alerts.high.length +
        alerts.warning.length === 0) && (
        <Text style={styles.safe}>🎉 All stock levels are safe!</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  header: { color: "#fff", fontSize: 22, fontWeight: "700" },
  sectionTitle: { marginTop: 18, marginBottom: 6, fontWeight: "700", fontSize: 16 },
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
  safe: { color: "#22c55e", marginTop: 40, fontSize: 16, textAlign: "center" },
});
