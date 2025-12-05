// src/screens/admin/AddUserScreen.js
import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import API from "../../api/client";
import { Picker } from "@react-native-picker/picker";
import { AuthContext } from "../../context/AuthContext";

export default function AddUserScreen({ navigation }) {
  const { auth } = useContext(AuthContext);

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
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  /* -------------------------------------------------------
      PICK IMAGE
  ---------------------------------------------------------*/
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

  /* -------------------------------------------------------
      ADD USER
  ---------------------------------------------------------*/
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone || !form.password) {
      return Alert.alert("Validation Error", "All required fields missing!");
    }

    try {
      const data = new FormData();
      Object.keys(form).forEach((key) => data.append(key, form[key]));

      await API.post("/api/users", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${auth?.token}`,
        },
      });

      Alert.alert("Success", "User created successfully!");

      fetchUsers();
      setForm({
        name: "",
        phone: "",
        email: "",
        password: "",
        role: "CUSTOMER",
        address: "",
        gstNumber: "",
      });
      setProfileImage(null);

    } catch (err) {
      console.log("Add User Error:", err.response?.data);
      Alert.alert("Error", err.response?.data?.message || "Failed to add user");
    }
  };

  /* -------------------------------------------------------
      FETCH ALL USERS
  ---------------------------------------------------------*/
  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);

      const res = await API.get("/api/users", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });

      setUsers(res.data.users || []);

    } catch (err) {
      console.log("Fetch Users Error:", err.response?.data || err.message);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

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

      {/* Inputs */}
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

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitText}>Create User</Text>
      </TouchableOpacity>

      {/* Users List */}
      <Text style={styles.listTitle}>All Users</Text>

      {loadingUsers ? (
        <Text style={{ color: "#fff" }}>Loading users...</Text>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.userItem}>
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.userEmail}>{item.email}</Text>
              <Text style={styles.userRole}>{item.role}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

/* -------------------------------------------------------
   STYLES
---------------------------------------------------------*/
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },

  title: { fontSize: 22, fontWeight: "700", color: "#fff", marginBottom: 20 },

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
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  image: { width: "100%", height: "100%", borderRadius: 50 },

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

  listTitle: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 10,
  },

  userItem: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  userName: { color: "#fff", fontSize: 16, fontWeight: "600" },
  userEmail: { color: "#94a3b8", fontSize: 13 },
  userRole: { color: "#3b82f6", fontSize: 13, marginTop: 4 },
});

