import React, { useContext } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { AuthContext } from "../../context/AuthContext";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const { auth, logout } = useContext(AuthContext); // ✅ Added logout
  const user = auth?.user;

  return (
    <View style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Image
          source={{
            uri:
              user?.avatar ||
              "https://cdn-icons-png.flaticon.com/512/1144/1144760.png",
          }}
          style={styles.profileImg}
        />
        <Text style={styles.name}>{user?.name || "User Name"}</Text>
        <Text style={styles.role}>{user?.role || "Role"}</Text>
      </View>

      {/* Details Card */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons name="mail-outline" size={20} color="#3b82f6" />
          <Text style={styles.value}>{user?.email || "-"}</Text>
        </View>
        <View style={styles.line} />

        <View style={styles.row}>
          <Ionicons name="call-outline" size={20} color="#3b82f6" />
          <Text style={styles.value}>{user?.phone || "-"}</Text>
        </View>
        <View style={styles.line} />

        <View style={styles.row}>
          <Ionicons name="person-circle-outline" size={20} color="#3b82f6" />
          <Text style={styles.value}>{user?.role || "-"}</Text>
        </View>
      </View>

      {/* 🔥 Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Ionicons name="log-out-outline" size={22} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", paddingHorizontal: 18 },
  header: {
    alignItems: "center",
    marginTop: 50,
    marginBottom: 25,
  },
  profileImg: {
    width: 90,
    height: 90,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#3b82f6",
  },
  name: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 10,
  },
  role: {
    color: "#60a5fa",
    fontSize: 14,
    marginTop: 4,
  },
  card: {
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  line: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 5,
  },
  value: {
    color: "#e2e8f0",
    fontSize: 16,
    marginLeft: 12,
  },

  /* 🔥 Logout Button */
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#dc2626",
    padding: 14,
    borderRadius: 12,
    marginTop: 25,
    justifyContent: "center",
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
  },
});
