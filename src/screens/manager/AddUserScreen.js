// src/screens/admin/AddUserScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import API from "../../api/client";
import { Picker } from "@react-native-picker/picker";

export default function AddUserScreen({ navigation }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    role: "CUSTOMER",
    address: "",
    gstNumber: "",
  });

  const [profileImage, setProfileImage] = useState(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0]);
    }
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone || !form.password) {
      return Alert.alert("Validation Error", "All required fields missing!");
    }

    try {
      const data = new FormData();
      Object.keys(form).forEach((key) => data.append(key, form[key]));

      if (profileImage) {
        data.append("profileImage", {
          uri: profileImage.uri,
          type: "image/jpeg",
          name: `profile_${Date.now()}.jpg`,
        });
      }

      const res = await API.post("/users", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      Alert.alert("Success", "User created successfully!");
      navigation.goBack();
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Failed to add user");
    }
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Add User</Text>

      {/* Profile Image Upload */}
      <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
        {profileImage ? (
          <Image source={{ uri: profileImage.uri }} style={styles.image} />
        ) : (
          <Ionicons name="camera" size={32} color="#9ca3af" />
        )}
      </TouchableOpacity>
      <Text style={styles.imgText}>Tap to upload profile photo</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor="#94a3b8"
        value={form.name}
        onChangeText={(v) => setForm({ ...form, name: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#94a3b8"
        autoCapitalize="none"
        keyboardType="email-address"
        value={form.email}
        onChangeText={(v) => setForm({ ...form, email: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Phone"
        placeholderTextColor="#94a3b8"
        keyboardType="phone-pad"
        value={form.phone}
        onChangeText={(v) => setForm({ ...form, phone: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#94a3b8"
        secureTextEntry
        value={form.password}
        onChangeText={(v) => setForm({ ...form, password: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Address"
        placeholderTextColor="#94a3b8"
        value={form.address}
        onChangeText={(v) => setForm({ ...form, address: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="GST Number"
        placeholderTextColor="#94a3b8"
        autoCapitalize="characters"
        value={form.gstNumber}
        onChangeText={(v) => setForm({ ...form, gstNumber: v })}
      />

      <Text style={styles.label}>Role</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={form.role}
          onValueChange={(v) => setForm({ ...form, role: v })}
          dropdownIconColor="#fff"
          style={{ color: "#fff" }}
        >
          <Picker.Item label="Admin" value="ADMIN" />
          <Picker.Item label="Manager" value="MANAGER" />
          <Picker.Item label="Dealer" value="DEALER" />
          <Picker.Item label="Customer" value="CUSTOMER" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitText}>Create User</Text>
      </TouchableOpacity>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 20,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    color: "#fff",
  },
  label: { color: "#fff", fontWeight: "600", marginBottom: 6 },
  pickerWrapper: {
    backgroundColor: "#1e293b",
    borderRadius: 10,
    marginBottom: 16,
  },
  imageContainer: {
    width: 90,
    height: 90,
    borderRadius: 50,
    backgroundColor: "#1e293b",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 50,
  },
  imgText: {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 10,
  },
  submitBtn: {
    backgroundColor: "#3b82f6",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  submitText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
});
