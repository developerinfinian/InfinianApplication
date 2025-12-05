import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
} from "react-native";
import API from "../../api/client";
import { AuthContext } from "../../context/AuthContext";
import { Ionicons } from "@expo/vector-icons";

export default function CustomerOrdersScreen({ navigation }) {
  const { auth, logout } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const res = await API.get("/api/orders/my-orders", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });

      setOrders(res.data.orders || []);
    } catch (err) {
      console.log("Order Load Error:", err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ color: "#fff", marginTop: 10 }}>Loading Orders...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a" }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Ionicons name="log-out-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {orders.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ color: "#9ca3af" }}>No orders yet!</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          contentContainerStyle={{ padding: 10 }}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("OrderDetails", { order: item })
              }
            >
              <View style={styles.rowBetween}>
                <Text style={styles.orderId}>Order #{item._id.slice(-6)}</Text>
                <Text style={styles.status(item.orderStatus)}>
                  {item.orderStatus}
                </Text>
              </View>

              <Text style={styles.date}>
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>

              {/* Order Items Preview */}
              {item.items.slice(0, 2).map((i, index) => (
                <View key={index} style={styles.itemRow}>
                  <Image
                    source={{ uri: i.product?.imageUrl }}
                    style={styles.itemImg}
                  />
                  <Text style={styles.itemName}>{i.product?.name}</Text>
                  <Text style={styles.itemQty}>x{i.qty}</Text>
                </View>
              ))}

              {item.items.length > 2 && (
                <Text style={{ color: "#9ca3af", marginTop: 5 }}>
                  + {item.items.length - 2} more items
                </Text>
              )}

              <View style={styles.rowBetween}>
                <Text style={styles.total}>Total: ₹{item.totalAmount}</Text>
                <Ionicons name="chevron-forward" size={22} color="#fff" />
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

// STYLES
const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#1e293b",
    alignItems: "center",
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  logoutBtn: {
    backgroundColor: "#dc2626",
    padding: 8,
    borderRadius: 8,
  },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  card: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  orderId: { color: "#fff", fontSize: 16, fontWeight: "700" },
  date: { color: "#9ca3af", marginTop: 4, marginBottom: 10 },

  status: (status) => ({
    color:
      status === "DELIVERED"
        ? "#22c55e"
        : status === "CANCELLED"
        ? "#ef4444"
        : "#facc15",
    fontWeight: "700",
  }),

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
  },
  itemImg: { width: 40, height: 40, borderRadius: 8, marginRight: 8 },
  itemName: { color: "#fff", flex: 1 },
  itemQty: { color: "#34d399", fontWeight: "700" },

  total: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    marginTop: 8,
  },
});
