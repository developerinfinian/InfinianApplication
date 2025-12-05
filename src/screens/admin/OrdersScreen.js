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
  TextInput,
} from "react-native";
import client from "../../api/client";
import { AuthContext } from "../../context/AuthContext";

export default function OrdersScreen() {
  const { auth } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Invoice Modal
  const [invoiceModal, setInvoiceModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [invoiceNumber, setInvoiceNumber] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await client.get("/api/orders/all", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });
      setOrders(res.data.orders || []);
    } catch (err) {
      console.log("Orders Fetch Error:", err?.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Save invoice number + mark order completed
  const saveInvoice = async () => {
    if (!selectedOrder) return;

    if (invoiceNumber.trim() === "") {
      alert("Please enter invoice number");
      return;
    }

    try {
      await client.put(
        `/api/orders/invoice/${selectedOrder._id}`,
        {
          invoiceNumber,
          status: "COMPLETED",
        },
        { headers: { Authorization: `Bearer ${auth?.token}` } }
      );

      setInvoiceModal(false);
      setInvoiceNumber("");
      fetchOrders();
    } catch (err) {
      console.log("Invoice Update Error:", err?.response?.data || err.message);
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case "COMPLETED":
        return "#22c55e";
      case "PROCESSING":
        return "#3b82f6";
      case "PENDING":
        return "#f59e0b";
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
            <View style={styles.card}>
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

              <Text style={styles.name}>👤 {item.user?.name}</Text>
              <Text style={styles.role}>Role: {item.user?.role}</Text>

              <View style={styles.divider} />

              {/* PRODUCTS */}
              {item.items?.map((p, i) => (
                <View key={i} style={styles.productRow}>
                  <Text style={styles.productName}>{p.product?.name}</Text>
                  <Text style={styles.qty}>Qty: {p.qty}</Text>
                  <Text style={styles.price}>₹ {p.product?.price}</Text>
                </View>
              ))}

              <View style={styles.divider} />

              <View style={styles.rowBetween}>
                <Text style={styles.total}>Total: ₹ {item.totalAmount}</Text>
              </View>

              <Text style={styles.date}>
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>

              {/* INVOICE DISPLAY */}
              {item.invoiceNumber ? (
                <Text style={{ color: "#38bdf8", marginTop: 5 }}>
                  Invoice: {item.invoiceNumber}
                </Text>
              ) : (
                <Text style={{ color: "#f87171", marginTop: 5 }}>
                  Invoice Pending
                </Text>
              )}
            </View>

            {/* BUTTON: ENTER INVOICE */}
            <TouchableOpacity
              onPress={() => {
                setSelectedOrder(item);
                setInvoiceModal(true);
              }}
            >
              <Text style={styles.changeStatusBtn}>
                {item.invoiceNumber ? "Update Invoice" : "Add Invoice"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* INVOICE MODAL */}
      <Modal visible={invoiceModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Enter Invoice Number</Text>

            <TextInput
              placeholder="Invoice Number"
              placeholderTextColor="#94a3b8"
              style={styles.input}
              value={invoiceNumber}
              onChangeText={setInvoiceNumber}
            />

            <TouchableOpacity style={styles.saveBtn} onPress={saveInvoice}>
              <Text style={{ color: "#fff", fontWeight: "600" }}>
                Save & Mark Completed
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setInvoiceModal(false)}
              style={styles.closeModal}
            >
              <Text style={{ color: "#fff" }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* STYLES (same as your original + input field added) */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  header: { fontSize: 22, fontWeight: "700", color: "#f9fafb", marginBottom: 16 },
  cardOuter: { marginBottom: 16 },
  card: { backgroundColor: "#1e293b", padding: 14, borderRadius: 10 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  orderId: { color: "#38bdf8", fontWeight: "700", fontSize: 13 },
  orderStatus: { color: "#fff", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, fontSize: 12 },
  name: { color: "#f1f5f9", marginTop: 8, fontSize: 15, fontWeight: "600" },
  role: { color: "#cbd5e1", fontSize: 13 },
  divider: { height: 1, backgroundColor: "#334155", marginVertical: 10 },
  productRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  productName: { color: "#e2e8f0", fontSize: 14, flex: 1 },
  qty: { color: "#cbd5e1", width: 60, textAlign: "right" },
  price: { color: "#22c55e", width: 60, textAlign: "right" },
  total: { fontSize: 16, fontWeight: "700", color: "#22c55e" },
  date: { color: "#94a3b8", fontSize: 12 },
  changeStatusBtn: { color: "#3b82f6", marginTop: 5, fontWeight: "700", fontSize: 13, alignSelf: "flex-end" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },

  modalContainer: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  modalBox: { backgroundColor: "#1e293b", padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: "700", marginBottom: 14 },

  input: {
    backgroundColor: "#0f172a",
    color: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    borderColor: "#334155",
    borderWidth: 1,
  },

  saveBtn: {
    backgroundColor: "#3b82f6",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  closeModal: { alignItems: "center", paddingVertical: 12 },
});
