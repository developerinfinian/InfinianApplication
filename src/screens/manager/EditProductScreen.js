// src/screens/admin/EditProductScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import client from "../../api/client";

export default function EditProductScreen({ route, navigation }) {
  const { productId } = route.params;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: "",
    sku: "",
    category: "",
    stockQty: "0",
    status: "ACTIVE",
    description: "",
    imageUrl: "",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const res = await client.get(`/api/products/${productId}`);
      const p = res.data?.product;
      if (!p) {
        Alert.alert("Error", "Product not found");
        return navigation.goBack();
      }

      setForm({
        name: p.name || "",
        price: String(p.price || ""),
        sku: p.sku || "",
        category: p.category || "",
        stockQty: String(p.stockQty ?? "0"),
        status: p.status || "ACTIVE",
        description: p.description || "",
        imageUrl: p.imageUrl || "",
      });
    } catch (err) {
      console.log("Fetch Product Error:", err.response?.data || err.message);
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to load product"
      );
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const handleUpdate = async () => {
    if (!form.name || !form.price) {
      return Alert.alert("Validation", "Name & Price are required!");
    }

    try {
      setSaving(true);
      await client.patch(`/api/products/${productId}`, {
        ...form,
        price: Number(form.price),
        stockQty: Number(form.stockQty),
      });

      Alert.alert("Success", "Product updated successfully!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      console.log("Update Product Error:", err.response?.data || err.message);
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to update product"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading product...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <Text style={styles.title}>Edit Product</Text>

      <Text style={styles.label}>Product Name *</Text>
      <TextInput
        style={styles.input}
        value={form.name}
        onChangeText={(v) => handleChange("name", v)}
      />

      <Text style={styles.label}>Price *</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={form.price}
        onChangeText={(v) => handleChange("price", v)}
      />

      <Text style={styles.label}>SKU</Text>
      <TextInput
        style={styles.input}
        value={form.sku}
        onChangeText={(v) => handleChange("sku", v)}
      />

      <Text style={styles.label}>Category</Text>
      <TextInput
        style={styles.input}
        value={form.category}
        onChangeText={(v) => handleChange("category", v)}
      />

      <Text style={styles.label}>Stock Quantity</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={form.stockQty}
        onChangeText={(v) => handleChange("stockQty", v)}
      />

      <Text style={styles.label}>Status (ACTIVE / INACTIVE)</Text>
      <TextInput
        style={styles.input}
        value={form.status}
        onChangeText={(v) => handleChange("status", v.toUpperCase())}
      />

      <Text style={styles.label}>Image URL</Text>
      <TextInput
        style={styles.input}
        value={form.imageUrl}
        onChangeText={(v) => handleChange("imageUrl", v)}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        multiline
        value={form.description}
        onChangeText={(v) => handleChange("description", v)}
      />

      <TouchableOpacity
        style={[styles.saveBtn, saving && { opacity: 0.6 }]}
        disabled={saving}
        onPress={handleUpdate}
      >
        <Text style={styles.saveText}>
          {saving ? "Saving..." : "Save Changes"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6", padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 8, color: "#4b5563" },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4b5563",
    marginBottom: 4,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  saveBtn: {
    marginTop: 20,
    backgroundColor: "#16a34a",
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: "center",
  },
  saveText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
});
