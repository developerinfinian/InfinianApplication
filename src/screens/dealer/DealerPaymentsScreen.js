// src/screens/dealer/DealerPaymentsScreen.js
import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from "react-native";
import client from "../../api/client";
import { AuthContext } from "../../context/AuthContext";

export default function DealerPaymentsScreen() {
  const { auth } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [payments, setPayments] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [reference, setReference] = useState("");

  const isDealer = auth?.user?.role === "DEALER";

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const res = await client.get("/dealer/payments");
      setPayments(res.data || []);
    } catch (err) {
      console.log("Dealer Payments Error:", err.response?.data || err.message);
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to load payments"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isDealer) {
      Alert.alert("Access Denied", "Only Dealer role can view payments.");
      return;
    }
    fetchPayments();
  }, [isDealer]);

  const openMarkPaidModal = (payment) => {
    setSelectedPayment(payment);
    setReference("");
    setModalVisible(true);
  };

  const markAsPaid = async () => {
    if (!reference.trim()) {
      return Alert.alert("Validation", "Please enter transaction reference.");
    }

    try {
      await client.post(`/dealer/payments/${selectedPayment._id}/mark-paid`, {
        reference,
      });
      Alert.alert("Success", "Payment marked as paid!");
      setModalVisible(false);
      fetchPayments();
    } catch (err) {
      console.log("Mark Paid Error:", err.response?.data || err.message);
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to update payment status"
      );
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.paymentCard}>
      <View style={styles.paymentHeader}>
        <Text style={styles.paymentTitle}>Invoice #{item.invoiceNumber}</Text>
        <Text
          style={[
            styles.paymentStatus,
            item.status === "DUE" && { backgroundColor: "#f97316" },
            item.status === "PAID" && { backgroundColor: "#22c55e" },
          ]}
        >
          {item.status}
        </Text>
      </View>
      <Text style={styles.paymentAmount}>₹ {item.amount}</Text>
      <Text style={styles.paymentMeta}>
        Due:{" "}
        {item.dueDate
          ? new Date(item.dueDate).toLocaleDateString()
          : "No due date"}
      </Text>
      {item.status === "DUE" && (
        <TouchableOpacity
          style={styles.markPaidBtn}
          onPress={() => openMarkPaidModal(item)}
        >
          <Text style={styles.markPaidText}>Mark as Paid</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  if (!isDealer) {
    return (
      <View style={styles.center}>
        <Text style={styles.deniedText}>Dealer access only.</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading payments...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Payments</Text>
      <Text style={styles.subtitle}>Outstanding & recent payments</Text>

      {payments.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No payments found.</Text>
        </View>
      ) : (
        <FlatList
          data={payments}
          keyExtractor={(item) => item._id || item.id?.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 32 }}
        />
      )}

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Mark as Paid</Text>
            <Text style={styles.modalSubtitle}>
              Invoice #{selectedPayment?.invoiceNumber}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Transaction reference / UTR no."
              value={reference}
              onChangeText={setReference}
            />
            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={[styles.secondaryBtn, { flex: 1, marginRight: 8 }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.secondaryText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.primaryBtn, { flex: 1 }]}
                onPress={markAsPaid}
              >
                <Text style={styles.primaryBtnText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    padding: 16,
  },
  center: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
  },
  deniedText: {
    color: "#b91c1c",
    fontWeight: "600",
  },
  loadingText: {
    marginTop: 8,
    color: "#4b5563",
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 12,
    color: "#6b7280",
  },
  emptyBox: {
    marginTop: 32,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
  },
  emptyText: {
    color: "#4b5563",
    fontWeight: "500",
  },
  paymentCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  paymentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  paymentTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  paymentStatus: {
    fontSize: 12,
    color: "#ffffff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: "hidden",
    backgroundColor: "#6b7280",
  },
  paymentAmount: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  paymentMeta: {
    marginTop: 4,
    color: "#6b7280",
  },
  markPaidBtn: {
    marginTop: 10,
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#1d4ed8",
  },
  markPaidText: {
    color: "#1d4ed8",
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.35)",
    justifyContent: "center",
    padding: 16,
  },
  modalCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 18,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  modalSubtitle: {
    marginTop: 4,
    color: "#6b7280",
    marginBottom: 12,
  },
  input: {
    borderRadius: 10,
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginBottom: 14,
    color: "#111827",
  },
  modalBtnRow: {
    flexDirection: "row",
  },
  secondaryBtn: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#d1d5db",
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: {
    color: "#4b5563",
    fontWeight: "500",
  },
  primaryBtn: {
    borderRadius: 999,
    backgroundColor: "#1d4ed8",
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
