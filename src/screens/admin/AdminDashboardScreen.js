import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../../context/AuthContext";
import client from "../../api/client";

import { BarChart, LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width - 20;

export default function AdminDashboardScreen() {
  const navigation = useNavigation();
  const { auth, logout } = useContext(AuthContext);

  const [stats, setStats] = useState(null);
  const [charts, setCharts] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await client.get("/api/dashboard/stats", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });
      setStats(res.data.stats);
    } catch (err) {
      console.log("STATS ERROR:", err.response?.data || err);
    }
  };

  const fetchCharts = async () => {
    try {
      const res = await client.get("/api/dashboard/charts", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });
      setCharts(res.data.charts);
    } catch (err) {
      console.log("CHART ERROR:", err.response?.data || err);
    }
  };

  useEffect(() => {
    const load = async () => {
      await fetchStats();
      await fetchCharts();
      setLoading(false);
    };
    load();
  }, []);

  if (loading || !stats || !charts) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ color: "#fff", marginTop: 10 }}>Loading Dashboard...</Text>
      </View>
    );
  }

  // SAFE CHART DATA
  const monthlyLabels =
    charts.monthlyRevenue?.map((d) => `M${d._id.month}`) || ["No"];
  const monthlyValues =
    charts.monthlyRevenue?.map((d) => d.total) || [0];

  const dailyLabels =
    charts.dailyOrders?.map((d) => `${d._id.day}`) || ["No"];
  const dailyValues =
    charts.dailyOrders?.map((d) => d.count) || [0];

  // SAFE CONFIG
  const chartConfig = {
    backgroundGradientFrom: "#1e293b",
    backgroundGradientTo: "#1e293b",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(59,130,246,${opacity})`,
    labelColor: (opacity = 1) => `rgba(255,255,255,${opacity})`,
    barPercentage: 0.7,
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Welcome, {auth?.user?.name} 👋</Text>
      <Text style={styles.subtitle}>Admin Dashboard Overview</Text>

      {/* ======= TOP CARDS ======= */}
      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Users</Text>
          <Text style={styles.cardValue}>{stats.totalUsers}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Orders</Text>
          <Text style={styles.cardValue}>{stats.totalOrders}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Today's Revenue</Text>
          <Text style={styles.cardValue}>₹{stats.todaysRevenue}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Monthly Revenue</Text>
          <Text style={styles.cardValue}>₹{stats.monthlyRevenue}</Text>
        </View>
      </View>

      {/* ======= MONTHLY REVENUE CHART ======= */}
      <Text style={styles.section}>📊 Monthly Revenue</Text>
      <BarChart
        data={{ labels: monthlyLabels, datasets: [{ data: monthlyValues }] }}
        width={screenWidth}
        height={220}
        chartConfig={chartConfig}
        style={styles.chart}
      />

      {/* ======= DAILY ORDERS CHART ======= */}
      <Text style={styles.section}>📈 Last 7 Days Orders</Text>
      <LineChart
        data={{ labels: dailyLabels, datasets: [{ data: dailyValues }] }}
        width={screenWidth}
        height={220}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
      />

      {/* ==========================================================
              🔥 HOT PRODUCTS (Top Selling)
      ========================================================== */}
      <Text style={styles.section}>🔥 Hot Products</Text>
      {stats.topProducts?.length > 0 ? (
        stats.topProducts.map((p, index) => (
          <View key={index} style={styles.productRow}>
            <Text style={styles.productName}>{p.name}</Text>
            <Text style={styles.productQty}>Sold: {p.totalQty}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.noData}>No top products yet</Text>
      )}

      {/* ==========================================================
              📦 LOW STOCK / STOCK OVERVIEW
      ========================================================== */}
      <Text style={styles.section}>📦 Low Stock</Text>
      {stats.lowStock?.length > 0 ? (
        stats.lowStock.map((p, index) => (
          <View key={index} style={styles.stockRow}>
            <Text style={styles.productName}>{p.name}</Text>
            <Text style={styles.lowStockQty}>Qty: {p.stock}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.noData}>All stock levels normal</Text>
      )}

      {/* ======= QUICK ACTIONS ======= */}
      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => navigation.navigate("Orders")}
      >
        <Text style={styles.buttonText}>View Orders</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ========================
        STYLES
======================== */
const styles = StyleSheet.create({
  container: { backgroundColor: "#0f172a", padding: 15, flex: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  title: { color: "#fff", fontSize: 22, fontWeight: "700" },
  subtitle: { color: "#9ca3af", marginBottom: 15 },

  row: { flexDirection: "row" },

  card: {
    backgroundColor: "#111827",
    padding: 16,
    borderRadius: 12,
    margin: 4,
    flex: 1,
  },
  cardLabel: { color: "#9ca3af", fontSize: 12 },
  cardValue: { color: "#fff", fontSize: 20, fontWeight: "700" },

  section: {
    color: "#fff",
    fontSize: 16,
    marginTop: 18,
    fontWeight: "700",
  },

  chart: { marginVertical: 10, borderRadius: 12 },

  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1e293b",
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
  },

  productName: { color: "#fff", fontSize: 14 },
  productQty: { color: "#3b82f6", fontSize: 14, fontWeight: "700" },

  stockRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1e293b",
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
  },

  lowStockQty: { color: "#ef4444", fontWeight: "700" },

  actionButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 10,
    marginTop: 25,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "700" },

  logout: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ef4444",
    marginTop: 20,
  },
  logoutText: { color: "#ef4444", textAlign: "center", fontWeight: "700" },
});
