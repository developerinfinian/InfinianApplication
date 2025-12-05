import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import API from "../../api/client";
import { Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../../context/AuthContext";

export default function ProductsScreen({ navigation }) {
  const { logout } = useContext(AuthContext); // ✅ get logout function

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      const res = await API.get("/api/products");
      setProducts(res.data.products);
    } catch (err) {
      console.log("Product load error", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a" }}>

      {/* 🔥 Logout Button */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Products</Text>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Ionicons name="log-out-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        style={styles.container}
        data={products}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("ProductDetails", { product: item })}
          >
            <Image source={{ uri: item.imageUrl }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price_customer}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#fff" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#1e293b",
    alignItems: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  logoutBtn: {
    backgroundColor: "#dc2626",
    padding: 8,
    borderRadius: 8,
  },

  container: { backgroundColor: "#0f172a", padding: 12 },
  center: { flex: 1, justifyContent: "center" },
  card: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 12,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  image: { width: 60, height: 60, borderRadius: 10 },
  name: { color: "#fff", fontSize: 16, fontWeight: "600" },
  price: { color: "#34d399", fontWeight: "700" },
});
