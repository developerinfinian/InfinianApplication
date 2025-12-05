// src/screens/admin/UserListScreen.js
import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Image,
  RefreshControl,
  Switch,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import client from "../../api/client";
import { AuthContext } from "../../context/AuthContext";

export default function UserListScreen() {
  const { auth } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const navigation = useNavigation();
  const isFocused = useIsFocused();

  /* ----------------------------------------------------------
     FETCH USERS (ADMIN / MANAGER ONLY)
  ------------------------------------------------------------*/
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await client.get("/api/users", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });

      setUsers(res.data?.users || []);
    } catch (err) {
      console.log("Fetch Users Error:", err.response?.data || err.message);
      Alert.alert("Error", "Failed to load users");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (isFocused) fetchUsers();
  }, [isFocused]);

  /* ----------------------------------------------------------
     DELETE USER
  ------------------------------------------------------------*/
  const confirmDelete = (id) => {
    Alert.alert("Delete User", "Are you sure?", [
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
      await client.delete(`/api/users/${id}`, {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });

      Alert.alert("Deleted", "User removed successfully");
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      console.log("Delete User Error:", err.response?.data || err.message);
      Alert.alert("Error", "Failed to delete user");
    }
  };

  /* ----------------------------------------------------------
     TOGGLE ACTIVE / INACTIVE
  ------------------------------------------------------------*/
  const toggleStatus = async (userId, currentStatus) => {
    try {
      await client.put(
        `/api/users/${userId}/status`,
        {},
        {
          headers: { Authorization: `Bearer ${auth?.token}` },
        }
      );

      fetchUsers();
    } catch {
      Alert.alert("Error", "Failed to update status");
    }
  };

  /* ----------------------------------------------------------
      RENDER USER CARD
  ------------------------------------------------------------*/
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{
          uri:
            item.profileImage ||
            "https://ui-avatars.com/api/?background=random&name=" + item.name,
        }}
        style={styles.image}
      />

      <View style={{ flex: 1, paddingLeft: 10 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.meta}>Phone: {item.phone}</Text>

        <Text style={styles.role(item.role)}>{item.role}</Text>
      </View>

      <View style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
        <Switch
          value={item.isActive}
          onValueChange={() => toggleStatus(item._id, item.isActive)}
          trackColor={{ false: "#4b5563", true: "#16a34a" }}
          thumbColor={item.isActive ? "#22c55e" : "#ef4444"}
        />

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[styles.btn, styles.editBtn]}
            onPress={() =>
              navigation.navigate("EditUser", { userId: item._id })
            }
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
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ marginTop: 8, color: "#fff" }}>Loading Users...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Manage Users</Text>
          <Text style={styles.subtitle}>Control users & permissions</Text>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate("AddUser")}
        >
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {/* USER LIST */}
      <FlatList
        data={users}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              fetchUsers();
            }}
            tintColor="#fff"
          />
        }
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  title: { color: "#fff", fontSize: 22, fontWeight: "700" },
  subtitle: { color: "#9ca3af" },

  addBtn: {
    backgroundColor: "#1d4ed8",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addBtnText: { color: "#fff", fontWeight: "700" },

  card: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: "#fff",
  },

  name: { color: "#fff", fontWeight: "700", fontSize: 16 },
  email: { color: "#9ca3af", fontSize: 13 },
  meta: { color: "#cbd5e1", fontSize: 12, marginTop: 2 },

  role: (role) => ({
    marginTop: 6,
    backgroundColor: role === "ADMIN" ? "#b91c1c" : "#2563eb",
    color: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 11,
    alignSelf: "flex-start",
  }),

  actionsRow: {
    flexDirection: "row",
    marginTop: 12,
  },

  btn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 6,
  },

  editBtn: { backgroundColor: "#0ea5e9" },
  deleteBtn: { backgroundColor: "#ef4444" },

  btnText: { color: "#fff", fontSize: 11, fontWeight: "700" },
});
