import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../../context/AuthContext";

export default function AdminSettingsScreen({ navigation }) {
  const { auth, logout } = useContext(AuthContext);
  const user = auth?.user;

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Image
          source={{
            uri:
              user?.profileImage
                ? `${API.defaults.baseURL}${user.profileImage}`
                : "https://cdn-icons-png.flaticon.com/512/1144/1144760.png",
          }}
          style={styles.profileImg}
        />
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.role}>{user?.role}</Text>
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
          <Ionicons name="location-outline" size={20} color="#3b82f6" />
          <Text style={styles.value}>{user?.address || "Not provided"}</Text>
        </View>

        {user?.gstNumber ? (
          <>
            <View style={styles.line} />
            <View style={styles.row}>
              <Ionicons name="document-text-outline" size={20} color="#3b82f6" />
              <Text style={styles.value}>{user?.gstNumber}</Text>
            </View>
          </>
        ) : null}
      </View>

      {/* Action Buttons */}
      <TouchableOpacity
        style={styles.editBtn}
        onPress={() => navigation.navigate("EditUserScreen", { userId: user?._id })}
      >
        <Ionicons name="create-outline" size={20} color="#fff" />
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Ionicons name="log-out-outline" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  header: { alignItems: "center", marginTop: 30, marginBottom: 20 },
  profileImg: {
    width: 95,
    height: 95,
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
  role: { color: "#60a5fa", marginTop: 4 },
  card: {
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 14,
    marginBottom: 20,
  },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  value: { color: "#e2e8f0", fontSize: 16, marginLeft: 12 },
  line: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 5,
  },
  editBtn: {
    backgroundColor: "#3b82f6",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  editText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  logoutBtn: {
    backgroundColor: "#ef4444",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
