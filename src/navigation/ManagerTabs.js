// src/navigation/ManagerTabs.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Only tab screens here
import ManagerDashboardScreen from "../screens/manager/ManagerDashboardScreen";
import UserListScreen from "../screens/manager/UserListScreen";
import ProductListScreen from "../screens/manager/ProductListScreen";
import OrdersScreen from "../screens/manager/OrdersScreen";
import StockScreen from "../screens/manager/StockScreen";
import ManagerSettingsScreen from "../screens/manager/ManagerSettingsScreen";

const Tab = createBottomTabNavigator();

export default function ManagerTabs() {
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
      <Tab.Screen name="Dashboard" component={ManagerDashboardScreen} />
      <Tab.Screen name="Products" component={ProductListScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Users" component={UserListScreen} />
      <Tab.Screen name="Stock" component={StockScreen} />
      <Tab.Screen name="Settings" component={ManagerSettingsScreen} />
    </Tab.Navigator>
  );
}
