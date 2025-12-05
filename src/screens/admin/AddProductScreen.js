import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import client from "../../api/client";
import { AuthContext } from "../../context/AuthContext";

export default function AddProductScreen() {
  const navigation = useNavigation();
  const { auth } = useContext(AuthContext);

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

  const handleSubmit = async () => {
    if (!auth?.token) {
      return Alert.alert("Unauthorized", "Please login again!");
    }

    if (auth.user.role !== "ADMIN") {
      return Alert.alert("Forbidden", "Only Admin can add products!");
    }

    if (!form.name || !form.price) {
      return Alert.alert("Validation", "Name & Price required!");
    }

    try {
      const res = await client.post("/api/products", {
        ...form,
        price: Number(form.price),
        stockQty: Number(form.stockQty),
      });

      Alert.alert("Success", "Product Added!");
      setForm({
        name: "",
        price: "",
        sku: "",
        category: "",
        stockQty: "0",
        status: "ACTIVE",
        description: "",
        imageUrl: "",
      });

      navigation.goBack(); // 👈 Navigate back after success

    } catch (err) {
      console.log("Add Product Error:", err?.response?.data);
      Alert.alert(
        "Error",
        err?.response?.data?.message || "Failed to add product"
      );
    }
  };

  return (
    <View style={styles.container}>

      {/* 🔙 Back Button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Add Product</Text>

      {Object.keys(form).map((key) => (
        <TextInput
          key={key}
          style={styles.input}
          placeholder={key}
          value={form[key]}
          onChangeText={(v) => setForm({ ...form, [key]: v })}
        />
      ))}

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  backBtn: { marginBottom: 10 },
  backText: { fontSize: 16, color: "#2563eb", fontWeight: "600" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    height: 45,
    backgroundColor: "#EEE",
    marginBottom: 12,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
});
