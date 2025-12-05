// src/screens/dealer/DealerSupportScreen.js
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

export default function DealerSupportScreen() {
  const { auth } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    subject: "",
    message: "",
  });

  const isDealer = auth?.user?.role === "DEALER";

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const res = await client.get("/dealer/support");
      setTickets(res.data || []);
    } catch (err) {
      console.log("Dealer Support Error:", err.response?.data || err.message);
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to load support tickets"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isDealer) {
      Alert.alert("Access Denied", "Only Dealer role can view support.");
      return;
    }
    fetchTickets();
  }, [isDealer]);

  const openCreateModal = () => {
    setForm({ subject: "", message: "" });
    setModalVisible(true);
  };

  const createTicket = async () => {
    if (!form.subject || !form.message) {
      return Alert.alert("Validation", "Subject and message are required.");
    }

    try {
      setCreating(true);
      await client.post("/dealer/support", {
        subject: form.subject,
        message: form.message,
      });
      Alert.alert("Success", "Support ticket created!");
      setModalVisible(false);
      fetchTickets();
    } catch (err) {
      console.log("Create Ticket Error:", err.response?.data || err.message);
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to create support ticket"
      );
    } finally {
      setCreating(false);
    }
  };

  const renderTicket = ({ item }) => (
    <View style={styles.ticketCard}>
      <View style={styles.ticketHeader}>
        <Text style={styles.ticketSubject}>{item.subject}</Text>
        <Text
          style={[
            styles.ticketStatus,
            item.status === "OPEN" && { backgroundColor: "#f97316" },
            item.status === "IN_PROGRESS" && { backgroundColor: "#0ea5e9" },
            item.status === "RESOLVED" && { backgroundColor: "#22c55e" },
          ]}
        >
          {item.status || "OPEN"}
        </Text>
      </View>
      <Text style={styles.ticketMessage} numberOfLines={2}>
        {item.message}
      </Text>
      <Text style={styles.ticketDate}>
        {item.createdAt
          ? new Date(item.createdAt).toLocaleString()
          : "No date"}
      </Text>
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
        <Text style={styles.loadingText}>Loading support...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.screenTitle}>Support</Text>
          <Text style={styles.subtitle}>
            Raise issues and track their status
          </Text>
        </View>
        <TouchableOpacity style={styles.primaryBtn} onPress={openCreateModal}>
          <Text style={styles.primaryBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>

      {tickets.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No tickets yet.</Text>
          <Text style={styles.emptySub}>Tap “+ New” to create one.</Text>
        </View>
      ) : (
        <FlatList
          data={tickets}
          keyExtractor={(item) => item._id || item.id?.toString()}
          renderItem={renderTicket}
          contentContainerStyle={{ paddingBottom: 32 }}
        />
      )}

      {/* Create Ticket Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => !creating && setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>New Support Ticket</Text>

            <TextInput
              style={styles.input}
              placeholder="Subject *"
              value={form.subject}
              onChangeText={(v) => setForm({ ...form, subject: v })}
            />
            <TextInput
              style={[styles.input, { height: 100 }]}
              placeholder="Describe your issue *"
              multiline
              value={form.message}
              onChangeText={(v) => setForm({ ...form, message: v })}
            />

            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={[styles.secondaryBtn, { flex: 1, marginRight: 8 }]}
                disabled={creating}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.secondaryText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.primaryBtn, { flex: 1, opacity: creating ? 0.6 : 1 }]}
                disabled={creating}
                onPress={createTicket}
              >
                <Text style={styles.primaryBtnText}>
                  {creating ? "Submitting..." : "Submit"}
                </Text>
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 12,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    marginTop: 4,
    color: "#6b7280",
  },
  primaryBtn: {
    backgroundColor: "#1d4ed8",
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: {
    color: "#ffffff",
    fontWeight: "600",
  },
  emptyBox: {
    marginTop: 32,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
  },
  emptyText: {
    color: "#111827",
    fontWeight: "600",
  },
  emptySub: {
    marginTop: 4,
    color: "#6b7280",
  },
  ticketCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  ticketHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  ticketSubject: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  ticketStatus: {
    fontSize: 12,
    color: "#ffffff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: "hidden",
    backgroundColor: "#6b7280",
  },
  ticketMessage: {
    marginTop: 6,
    color: "#4b5563",
  },
  ticketDate: {
    marginTop: 6,
    fontSize: 12,
    color: "#9ca3af",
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
    marginBottom: 12,
  },
  input: {
    borderRadius: 10,
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginBottom: 10,
    color: "#111827",
  },
  modalBtnRow: {
    flexDirection: "row",
    marginTop: 6,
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
});
