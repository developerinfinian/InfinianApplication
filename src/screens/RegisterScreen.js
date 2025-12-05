import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from "react-native";
import axios from "axios";

const API = "https://orderapplication.onrender.com/api/auth/register";


export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !phone || !password) {
      return Alert.alert("Error", "All fields are required");
    }

    try {
      setLoading(true);
      await axios.post(API, { name, email, phone, password, role: "User" });
      Alert.alert("Success", "Account created! Please login.");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <TextInput placeholder="Name" style={styles.input} value={name} onChangeText={setName} />
      <TextInput placeholder="Email" style={styles.input} value={email}
        onChangeText={setEmail} autoCapitalize="none" />
      <TextInput placeholder="Phone" style={styles.input} value={phone}
        onChangeText={setPhone} keyboardType="phone-pad" />
      <TextInput placeholder="Password" style={styles.input}
        secureTextEntry value={password} onChangeText={setPassword} />

      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Creating..." : "Register"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827", padding: 24 },
  title: { fontSize: 22, fontWeight: "700", color: "#fff", marginBottom: 20 },
  input: {
    backgroundColor: "#1f2937", padding: 12, borderRadius: 8,
    marginBottom: 12, color: "#fff",
  },
  button: {
    backgroundColor: "#3b82f6", paddingVertical: 12,
    borderRadius: 8, alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
