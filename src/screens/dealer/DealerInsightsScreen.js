import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { AuthContext } from "../../context/AuthContext";

export default function DealerInsightsScreen() {
  const { auth } = useContext(AuthContext);
  const [refreshing, setRefreshing] = useState(false);

  const isDealer = auth?.user?.role === "DEALER";

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  if (!isDealer) {
    return (
      <View style={styles.center}>
        <Text style={styles.deniedText}>Dealer access only.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Text style={styles.screenTitle}>Dealer Dashboard</Text>
      <Text style={styles.subtitle}>Sales analytics & performance</Text>

      {/* KPI CARDS */}
      <View style={styles.row}>
        <View style={styles.cardPrimary}>
          <Text style={styles.cardLabel}>Total Orders</Text>
          <Text style={styles.cardValue}>125</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Pending Orders</Text>
          <Text style={styles.cardValueEmphasis}>7</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Completed Orders</Text>
          <Text style={styles.cardValue}>118</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Pending Payments</Text>
          <Text style={styles.cardValueEmphasis}>₹ 85,200</Text>
        </View>
      </View>

      {/* REVENUE CARD */}
      <View style={styles.fullCard}>
        <Text style={styles.cardLabel}>Total Revenue</Text>
        <Text style={styles.bigNumber}>₹ 5,42,600</Text>
        <Text style={styles.subInfo}>This month: ₹ 62,100</Text>
      </View>

      {/* MONTHLY CHART SECTION */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Monthly Revenue Trend</Text>
          <TouchableOpacity>
            <Text style={styles.linkBtn}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chartRow}>
          {[30, 80, 50, 95, 60, 110].map((h, i) => (
            <View key={i} style={styles.chartBarWrapper}>
              <View style={[styles.chartBar, { height: h + 20 }]} />
              <Text style={styles.chartLabel}>
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i]}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* TOP PRODUCTS */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Selling Items</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            { name: "Ultra Cement", qty: 150 },
            { name: "Eco Bricks", qty: 120 },
            { name: "Iron Rods", qty: 95 },
          ].map((item, i) => (
            <View key={i} style={styles.productCard}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productQty}>{item.qty} Orders</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* RECENT ORDERS */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
        </View>

        {[
          { product: "Ultra Cement", qty: 4, status: "COMPLETED" },
          { product: "Iron Rods", qty: 8, status: "PENDING" },
          { product: "Eco Bricks", qty: 2, status: "COMPLETED" },
        ].map((o, i) => (
          <View key={i} style={styles.orderRow}>
            <View>
              <Text style={styles.orderProduct}>{o.product}</Text>
              <Text style={styles.orderQty}>Qty: {o.qty}</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                o.status === "COMPLETED"
                  ? { backgroundColor: "#22c55e" }
                  : { backgroundColor: "#f97316" },
              ]}
            >
              <Text style={styles.statusText}>{o.status}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#f3f4f6", padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  deniedText: { color: "#d00000", fontSize: 15 },
  screenTitle: { fontSize: 22, fontWeight: "700", color: "#111827" },
  subtitle: { marginBottom: 16, color: "#6b7280" },

  row: { flexDirection: "row", gap: 12, marginBottom: 12 },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    elevation: 2,
  },
  cardPrimary: {
    flex: 1,
    backgroundColor: "#1d4ed8",
    padding: 14,
    borderRadius: 12,
  },
  cardLabel: { color: "#6b7280", fontSize: 13 },
  cardValue: { marginTop: 6, fontSize: 20, fontWeight: "700", color: "#111827" },
  cardValueEmphasis: { color: "#b91c1c", fontSize: 18, fontWeight: "700" },

  fullCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  bigNumber: { fontSize: 26, fontWeight: "800", color: "#111827" },
  subInfo: { color: "#6b7280", marginTop: 4 },

  section: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between" },
  sectionTitle: { fontSize: 17, fontWeight: "700", color: "#111827" },
  linkBtn: { color: "#1d4ed8", fontWeight: "600" },

  chartRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    alignItems: "flex-end",
  },
  chartBarWrapper: { alignItems: "center" },
  chartBar: {
    width: 14,
    borderRadius: 999,
    backgroundColor: "#1d4ed8",
  },
  chartLabel: { marginTop: 4, fontSize: 10, color: "#4b5563" },

  productCard: {
    width: 140,
    marginRight: 12,
    padding: 14,
    backgroundColor: "#e0e7ff",
    borderRadius: 12,
  },
  productName: { fontWeight: "700", color: "#1e3a8a" },
  productQty: { marginTop: 4, color: "#1e40af" },

  orderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  orderProduct: { fontWeight: "600", color: "#111827" },
  orderQty: { color: "#6b7280", marginTop: 2 },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: "center",
  },
  statusText: { color: "#fff", fontWeight: "700", fontSize: 12 },
});
