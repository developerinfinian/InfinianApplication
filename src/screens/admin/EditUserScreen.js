// src/screens/admin/EditUserScreen.js
import React, { useState, useEffect, useContext } from "react";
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
import { AuthContext } from "../../context/AuthContext";

export default function EditUserScreen({ route, navigation }) {
  const { userId } = route.params;
  const { auth } = useContext(AuthContext);

  const [form, setForm] = useState(null);
  const [newImage, setNewImage] = useState(null);

  /* ------------------------------------------------------
      FETCH SINGLE USER
  ---------------------------------------------------------*/
  const fetchUser = async () => {
    try {
      const res = await API.get(`/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });

      setForm(res.data.user);
    } catch (err) {
      console.log("Fetch error:", err?.response?.data || err.message);
      Alert.alert("Error", "Unable to load user details");
    }
  };

  /* ------------------------------------------------------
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
      setNewImage(result.assets[0]);
    }
  };

  /* ------------------------------------------------------
      UPDATE USER
  ---------------------------------------------------------*/
  const handleUpdate = async () => {
    try {
      const data = new FormData();

      Object.keys(form).forEach((key) => {
        if (key !== "profileImage") data.append(key, form[key] || "");
      });

      if (newImage) {
        data.append("profileImage", {
          uri: newImage.uri,
          type: "image/jpeg",
          name: `profile_${Date.now()}.jpg`,
        });
      }

      await API.put(`/api/users/${userId}`, data, {
        headers: {
          Authorization: `Bearer ${auth?.token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      Alert.alert("Updated", "User updated successfully!");
      navigation.goBack();
    } catch (err) {
      console.log("Update Error:", err?.response?.data || err.message);
      Alert.alert("Error", "Failed to update user");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (!form)
    return (
      <View style={styles.center}>
        <Text style={{ color: "#fff" }}>Loading...</Text>
      </View>
    );

  /* ------------------------------------------------------
      IMAGE HANDLING
  ---------------------------------------------------------*/
  const getProfileUri = () => {
    if (newImage?.uri) return newImage.uri;

    if (form.profileImage && form.profileImage !== "")
      return `${API.defaults.baseURL}${form.profileImage}`;

    return "https://cdn-icons-png.flaticon.com/512/1144/1144760.png";
  };

  return (
    <View style={styles.container}>
      {/* BACK BUTTON */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Edit User</Text>

      {/* IMAGE */}
      <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
        <Image source={{ uri: getProfileUri() }} style={styles.image} />
      </TouchableOpacity>

      <Text style={styles.imgText}>Tap to change profile photo</Text>

      {/* FIELDS */}
      <TextInput
        style={styles.input}
        placeholder="Name"
        placeholderTextColor="#94a3b8"
        value={form.name}
        onChangeText={(v) => setForm({ ...form, name: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Phone"
        placeholderTextColor="#94a3b8"
        value={form.phone}
        onChangeText={(v) => setForm({ ...form, phone: v })}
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

      {/* ROLE SELECT */}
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

      {/* SUBMIT */}
      <TouchableOpacity style={styles.submitBtn} onPress={handleUpdate}>
        <Text style={styles.submitText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ------------------------------------------------------
      STYLES
---------------------------------------------------------*/
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 20,
    marginTop: 6,
  },

  input: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    color: "#fff",
  },

  label: { color: "#fff", marginBottom: 6, fontWeight: "600" },

  pickerWrapper: {
    backgroundColor: "#1e293b",
    borderRadius: 8,
    marginBottom: 15,
  },

  imageContainer: {
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: "#1e293b",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  image: { width: "100%", height: "100%", borderRadius: 60 },

  imgText: {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 6,
  },

  submitBtn: {
    backgroundColor: "#3b82f6",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 14,
  },

  submitText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
});
