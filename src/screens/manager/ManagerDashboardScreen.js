import React, {
  useContext,
  useEffect,
  useState,
  useRef,
} from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../../context/AuthContext";

export default function ManagerDashboardScreen() {
  const navigation = useNavigation();
  const { auth, logout } = useContext(AuthContext);
  const user = auth?.user;

  const [isLoading, setIsLoading] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Simulate loading (later you can tie this to real API call)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }).start();
    }, 1500);

    return () => clearTimeout(timer);
  }, [fadeAnim]);

  // Static dashboard data (replace with API later)
  const dashboardStats = [
    {
      label: "Total Users",
      value: 24,
      icon: "people-outline",
      color: "#3b82f6",
    },
    {
      label: "Products",
      value: 18,
      icon: "cube-outline",
      color: "#10b981",
    },
    {
      label: "Open Orders",
      value: 7,
      icon: "file-tray-stacked-outline",
      color: "#eab308",
    },
    {
      label: "Revenue",
      value: "₹1.2L",
      icon: "cash-outline",
      color: "#f43f5e",
    },
  ];

  // Skeleton box component
  const SkeletonBox = ({ style }) => {
    const opacity = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0.8,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.3,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }, [opacity]);

    return (
      <Animated.View
        style={[
          {
            backgroundColor: "#1e293b",
            borderRadius: 8,
          },
          style,
          { opacity },
        ]}
      />
    );
  };

  // While loading → show skeleton layout
  if (isLoading) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header Skeleton */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <SkeletonBox style={{ width: 180, height: 24, marginBottom: 8 }} />
            <SkeletonBox style={{ width: 90, height: 18 }} />
          </View>
          <SkeletonBox style={{ width: 32, height: 32, borderRadius: 16 }} />
        </View>

        <SkeletonBox
          style={{ width: 190, height: 16, marginTop: 14, marginBottom: 18 }}
        />

        {/* Stat Cards Skeleton */}
        <View style={styles.statsContainer}>
          {[1, 2, 3, 4].map((i) => (
            <SkeletonBox
              key={i}
              style={{
                width: "48%",
                height: 90,
                marginBottom: 12,
              }}
            />
          ))}
        </View>

        {/* Chart Skeleton */}
        <SkeletonBox
          style={{
            width: "100%",
            height: 170,
            marginTop: 18,
            borderRadius: 14,
          }}
        />

        {/* Quick Actions Skeleton */}
        <SkeletonBox
          style={{
            width: 120,
            height: 18,
            marginTop: 24,
            marginBottom: 12,
          }}
        />
        <SkeletonBox
          style={{
            width: "100%",
            height: 48,
            marginBottom: 10,
          }}
        />
        <SkeletonBox
          style={{
            width: "100%",
            height: 48,
            marginBottom: 10,
          }}
        />
        <SkeletonBox
          style={{
            width: "100%",
            height: 48,
            marginBottom: 10,
          }}
        />
      </ScrollView>
    );
  }

  // Main Screen (after loading)
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <View className="headerRow" style={styles.headerRow}>
          <View>
            <Text style={styles.welcome}>
              Hello, {user?.name || "Manager"} 👋
            </Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>
                {user?.role || "MANAGER"}
              </Text>
            </View>
          </View>
          <Ionicons
            name="notifications-outline"
            size={28}
            color="#94a3b8"
          />
        </View>
        <Text style={styles.subtitle}>Corporate dashboard overview</Text>
      </Animated.View>

      {/* Stat Cards */}
      <View style={styles.statsContainer}>
        {dashboardStats.map((item, index) => (
          <Animated.View
            key={index}
            style={[
              styles.statCard,
              { borderLeftColor: item.color, opacity: fadeAnim },
            ]}
          >
            <Ionicons name={item.icon} size={23} color={item.color} />
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
          </Animated.View>
        ))}
      </View>

      {/* Fake Chart Block (placeholder for real charts / analytics link) */}
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.sectionTitle}>Orders & Revenue</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("OrdersAnalytics")}
          >
            <Text style={styles.linkText}>View Analytics →</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.chartSubText}>
          Insight snapshot for the current period (demo data).
        </Text>
        <View style={styles.chartPlaceholder}>
          <Ionicons
            name="stats-chart-outline"
            size={40}
            color="#4b5563"
          />
          <Text style={styles.chartPlaceholderText}>
            Detailed charts in Analytics screen
          </Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate("Users")}
        >
          <Ionicons
            name="people-circle-outline"
            size={20}
            color="#fff"
          />
          <Text style={styles.actionText}>Manage Users</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate("Products")}
        >
          <Ionicons name="cube-outline" size={20} color="#fff" />
          <Text style={styles.actionText}>Manage Products</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate("Orders")}
        >
          <Ionicons
            name="file-tray-full-outline"
            size={20}
            color="#fff"
          />
          <Text style={styles.actionText}>Orders</Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Ionicons name="log-out-outline" size={20} color="#ef4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      {/* Floating Action Button: Shortcut (e.g. Add User) */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddUser")}
      >
        <Ionicons name="add-outline" size={30} color="#fff" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: "#0f172a",
    flexGrow: 1,
    paddingBottom: 90,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  welcome: { fontSize: 24, color: "#fff", fontWeight: "700" },
  roleBadge: {
    backgroundColor: "#1e40af",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 4,
  },
  roleText: { color: "#bfdbfe", fontWeight: "600", fontSize: 11 },
  subtitle: { color: "#94a3b8", marginVertical: 10, fontSize: 14 },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statCard: {
    width: "48%",
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  statValue: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "700",
    marginTop: 8,
  },
  statLabel: { color: "#94a3b8", fontSize: 13, marginTop: 2 },

  chartCard: {
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 14,
    marginTop: 18,
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  chartSubText: {
    color: "#9ca3af",
    fontSize: 12,
    marginTop: 4,
    marginBottom: 12,
  },
  chartPlaceholder: {
    borderWidth: 1,
    borderColor: "#374151",
    borderStyle: "dashed",
    borderRadius: 12,
    paddingVertical: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  chartPlaceholderText: {
    color: "#9ca3af",
    fontSize: 12,
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 16,
    color: "#e2e8f0",
    fontWeight: "600",
    marginTop: 22,
    marginBottom: 10,
  },
  linkText: {
    color: "#60a5fa",
    fontSize: 12,
    fontWeight: "600",
  },
  actionButtons: { gap: 10 },
  actionBtn: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    alignItems: "center",
  },
  actionText: { color: "#fff", fontSize: 15, fontWeight: "600" },
  logoutBtn: {
    marginTop: 30,
    borderWidth: 1,
    borderColor: "#ef4444",
    borderRadius: 10,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  logoutText: { color: "#ef4444", fontSize: 15, fontWeight: "600" },

  fab: {
    backgroundColor: "#2563eb",
    width: 55,
    height: 55,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 25,
    right: 25,
    elevation: 10,
  },
});
