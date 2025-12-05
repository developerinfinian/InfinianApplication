// src/screens/admin/ProductListScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import client from "../../api/client";

export default function ProductListScreen() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await client.get("/api/products");
      setProducts(res.data?.products || []);
    } catch (err) {
      console.log("Fetch Products Error:", err.response?.data || err.message);
      Alert.alert("Error", "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) fetchProducts();
  }, [isFocused]);

  const confirmDelete = (id) => {
    Alert.alert("Delete Product", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => handleDelete(id),
      },
    ]);
  };

  const handleDelete = async (id) => {
    try {
      await client.delete(`/products/${id}`);
      Alert.alert("Deleted", "Product removed successfully");
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.log("Delete Error:", err.response?.data || err.message);
      Alert.alert("Error", "Failed to delete product");
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* Product Image */}
      <Image
        source={{
          uri: item.imageUrl
            ? item.imageUrl
            : "https://via.placeholder.com/80?text=No+Image",
        }}
        style={styles.image}
      />

      {/* Product Info */}
      <View style={{ flex: 1, paddingLeft: 10 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>₹ {item.price}</Text>

        {item.category && (
          <Text style={styles.meta}>Category: {item.category}</Text>
        )}

        <Text style={styles.meta}>Stock: {item.stockQty}</Text>

        <Text style={styles.status(item.status)}>
          {item.status === "ACTIVE" ? "ACTIVE" : "INACTIVE"}
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actionsCol}>
        <TouchableOpacity
          style={[styles.btn, styles.editBtn]}
          onPress={() => navigation.navigate("EditProduct", { productId: item._id })}
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.deleteBtn]}
          onPress={() => confirmDelete(item._id)}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Products</Text>
          <Text style={styles.subtitle}>Manage your catalog</Text>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate("AddProduct")}
        >
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {/* Display Items */}
      {products.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No products found.</Text>
          <Text style={styles.emptySub}>Tap “+ Add” to create first product.</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 30 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6", padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 8, color: "#4b5563" },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 14,
  },
  title: { fontSize: 22, fontWeight: "700", color: "#111827" },
  subtitle: { color: "#6b7280" },
  addBtn: {
    backgroundColor: "#1d4ed8",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  addBtnText: { color: "#ffffff", fontWeight: "700" },
  emptyBox: {
    marginTop: 40,
    backgroundColor: "#e5e7eb",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  emptyText: { fontWeight: "700", color: "#111827" },
  emptySub: { marginTop: 4, color: "#6b7280", fontSize: 13 },

  card: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
    elevation: 2,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fafafa",
  },
  name: { fontSize: 16, fontWeight: "700", color: "#111827" },
  price: { marginTop: 3, fontSize: 15, fontWeight: "700", color: "#10b981" },
  meta: { marginTop: 3, fontSize: 12, color: "#6b7280" },
  status: (status) => ({
    marginTop: 6,
    fontSize: 11,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    color: "#ffffff",
    alignSelf: "flex-start",
    backgroundColor: status === "ACTIVE" ? "#16a34a" : "#6b7280",
  }),
  actionsCol: {
    justifyContent: "space-between",
    marginLeft: 10,
  },
  btn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
  },
  editBtn: { backgroundColor: "#0ea5e9" },
  deleteBtn: { backgroundColor: "#ef4444" },
  btnText: { color: "#fff", fontSize: 12, fontWeight: "600" },
});
