// src/navigation/AdminTabs.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Only tab screens here
import AdminDashboardScreen from "../screens/admin/AdminDashboardScreen";
import UserListScreen from "../screens/admin/UserListScreen";
import ProductListScreen from "../screens/admin/ProductListScreen";
import OrdersScreen from "../screens/admin/OrdersScreen";
import StockScreen from "../screens/admin/StockScreen";
import AdminSettingsScreen from "../screens/admin/AdminSettingsScreen";

const Tab = createBottomTabNavigator();

export default function AdminTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0f172a",
          height: 65,
          paddingBottom: 6,
        },
        tabBarActiveTintColor: "#3b82f6",
        tabBarInactiveTintColor: "#64748b",
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Dashboard: "grid-outline",
            Products: "cube-outline",
            Orders: "receipt-outline",
            Users: "people-outline",
            Stock: "analytics-outline",
            Settings: "settings-outline",
          };
          return (
            <Ionicons
              name={icons[route.name]}
              size={size + 4}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={AdminDashboardScreen} />
      <Tab.Screen name="Products" component={ProductListScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Users" component={UserListScreen} />
      <Tab.Screen name="Stock" component={StockScreen} />
      <Tab.Screen name="Settings" component={AdminSettingsScreen} />
    </Tab.Navigator>
  );
}
