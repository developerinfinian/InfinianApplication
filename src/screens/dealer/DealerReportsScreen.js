// src/screens/dealer/DealerReportsScreen.js
import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Alert,
  Linking,
} from "react-native";
import client from "../../api/client";
import { AuthContext } from "../../context/AuthContext";

export default function DealerReportsScreen() {
  const { auth } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState([]);

  const isDealer = auth?.user?.role === "DEALER";

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await client.get("/dealer/reports");
      // expected: [{_id, title, period, url, createdAt}]
      setReports(res.data || []);
    } catch (err) {
      console.log("Dealer Reports Error:", err.response?.data || err.message);
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to load reports"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isDealer) {
      Alert.alert("Access Denied", "Only Dealer role can view reports.");
      return;
    }
    fetchReports();
  }, [isDealer]);

  const openReport = async (url) => {
    if (!url) return Alert.alert("Error", "Report URL missing.");
    const supported = await Linking.canOpenURL(url);
    if (!supported) {
      return Alert.alert("Error", "Cannot open this report link.");
    }
    Linking.openURL(url);
  };

  const renderItem = ({ item }) => (
    <View style={styles.reportCard}>
      <Text style={styles.reportTitle}>{item.title}</Text>
      <Text style={styles.reportPeriod}>{item.period}</Text>
      <Text style={styles.reportDate}>
        Generated:{" "}
        {item.createdAt
          ? new Date(item.createdAt).toLocaleDateString()
          : "Unknown"}
      </Text>
      <TouchableOpacity
        style={styles.downloadBtn}
        onPress={() => openReport(item.url)}
      >
        <Text style={styles.downloadText}>Download</Text>
      </TouchableOpacity>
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
        <Text style={styles.loadingText}>Loading reports...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Reports</Text>
      <Text style={styles.subtitle}>Download your performance reports</Text>

      {reports.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No reports available.</Text>
        </View>
      ) : (
        <FlatList
          data={reports}
          keyExtractor={(item) => item._id || item.id?.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 32 }}
        />
      )}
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
  reportCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  reportPeriod: {
    marginTop: 4,
    color: "#4b5563",
  },
  reportDate: {
    marginTop: 6,
    color: "#9ca3af",
    fontSize: 12,
  },
  downloadBtn: {
    marginTop: 10,
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#1d4ed8",
  },
  downloadText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
