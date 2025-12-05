// src/screens/admin/OrdersScreen.js
import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import client from "../../api/client";
import { AuthContext } from "../../context/AuthContext";

export default function OrdersScreen({ navigation }) {
  const { auth } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusModal, setStatusModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await client.get("/api/orders/all", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });
      setOrders(res.data.orders || []);
    } catch (err) {
      console.log("🔴 Orders Fetch Error:", err?.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (newStatus) => {
    if (!selectedOrder) return;

    try {
      await client.put(
        `/api/orders/status/${selectedOrder._id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${auth?.token}` } }
      );

      setStatusModal(false);
      fetchOrders();
    } catch (err) {
      console.log("Status Update Error:", err?.response?.data || err.message);
    }
  };

  const statusColor = (orderStatus) => {
    switch (orderStatus) {
      case "DELIVERED":
        return "#22c55e";
      case "PROCESSING":
        return "#3b82f6";
      case "PLACED":
        return "#0284c7";
      case "CANCELLED":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ color: "#fff", marginTop: 10 }}>Loading orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Orders</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.cardOuter}>
            {/* Clicking card → BillScreen */}
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.7}
              onPress={() => navigation.navigate("BillScreen", { order: item })}
            >
              {/* ORDER ID + STATUS */}
              <View style={styles.rowBetween}>
                <Text style={styles.orderId}>#{item._id.slice(-6)}</Text>
                <Text
                  style={[
                    styles.orderStatus,
                    { backgroundColor: statusColor(item.orderStatus) },
                  ]}
                >
                  {item.orderStatus}
                </Text>
              </View>

              {/* USER DETAILS */}
              <Text style={styles.name}>👤 {item.user?.name}</Text>
              <Text style={styles.role}>Role: {item.user?.role}</Text>

              <View style={styles.divider} />

              {/* PRODUCTS */}
              {item.items?.map((p, index) => (
                <View key={index} style={styles.productRow}>
                  <Text style={styles.productName}>{p.product?.name}</Text>
                  <Text style={styles.qty}>Qty: {p.qty}</Text>
                  <Text style={styles.price}>₹ {p.product?.price}</Text>
                </View>
              ))}

              <View style={styles.divider} />

              {/* TOTAL */}
              <View style={styles.rowBetween}>
                <Text style={styles.total}>Total: ₹ {item.totalAmount}</Text>
              </View>

              {/* DATE */}
              <Text style={styles.date}>
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            </TouchableOpacity>

            {/* Change Status (SEPARATE BUTTON) */}
            <TouchableOpacity
              onPress={() => {
                setSelectedOrder(item);
                setStatusModal(true);
              }}
            >
              <Text style={styles.changeStatusBtn}>Change Status</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* STATUS MODAL */}
      <Modal visible={statusModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Update Order Status</Text>

            {["PLACED", "PROCESSING", "DELIVERED", "CANCELLED"].map(
              (status) => (
                <TouchableOpacity
                  key={status}
                  style={styles.statusOption}
                  onPress={() => updateStatus(status)}
                >
                  <Text style={styles.statusText}>{status}</Text>
                </TouchableOpacity>
              )
            )}

            <TouchableOpacity
              onPress={() => setStatusModal(false)}
              style={styles.closeModal}
            >
              <Text style={{ color: "#fff" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* ----------------------------------------------------------
      STYLES
---------------------------------------------------------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },

  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f9fafb",
    marginBottom: 16,
  },

  cardOuter: { marginBottom: 16 },

  card: {
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 10,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  orderId: { color: "#38bdf8", fontWeight: "700", fontSize: 13 },

  orderStatus: {
    color: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
  },

  name: { color: "#f1f5f9", marginTop: 8, fontSize: 15, fontWeight: "600" },
  role: { color: "#cbd5e1", fontSize: 13 },

  divider: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 10,
  },

  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  productName: { color: "#e2e8f0", fontSize: 14, flex: 1 },
  qty: { color: "#cbd5e1", width: 60, textAlign: "right" },
  price: { color: "#22c55e", width: 60, textAlign: "right" },

  total: { fontSize: 16, fontWeight: "700", color: "#22c55e" },

  date: { color: "#94a3b8", fontSize: 12 },

  changeStatusBtn: {
    color: "#3b82f6",
    marginTop: 5,
    fontWeight: "700",
    fontSize: 13,
    alignSelf: "flex-end",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },

  modalBox: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  modalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },

  statusOption: {
    paddingVertical: 12,
    borderBottomColor: "#334155",
    borderBottomWidth: 1,
  },

  statusText: { color: "#cbd5e1", fontSize: 16 },

  closeModal: {
    marginTop: 20,
    alignItems: "center",
    paddingVertical: 12,
  },
});

