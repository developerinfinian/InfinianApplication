import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Dealer Screens
import DealerInsightsScreen from "../screens/dealer/DealerInsightsScreen";
import DealerOrdersScreen from "../screens/dealer/DealerOrdersScreen";
import DealerPaymentsScreen from "../screens/dealer/DealerPaymentsScreen";
import DealerReportsScreen from "../screens/dealer/DealerReportsScreen";
import DealerSupportScreen from "../screens/dealer/DealerSupportScreen";
import ProfileScreen from "../screens/customer/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function DealerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0f172a",
          height: 65,
          borderTopColor: "transparent",
          paddingBottom: 6,
        },
        tabBarActiveTintColor: "#10b981",
        tabBarInactiveTintColor: "#64748b",
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Insights: "bar-chart-outline",
            Orders: "clipboard-outline",
            Payments: "card-outline",
            Reports: "document-text-outline",
            Support: "help-buoy-outline",
            Profile: "person-circle-outline",
          };
          return <Ionicons name={icons[route.name]} size={size + 4} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Insights" component={DealerInsightsScreen} />
      <Tab.Screen name="Orders" component={DealerOrdersScreen} />
      <Tab.Screen name="Payments" component={DealerPaymentsScreen} />
      <Tab.Screen name="Reports" component={DealerReportsScreen} />
      <Tab.Screen name="Support" component={DealerSupportScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
