// navigation/ManagerNavigator.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Tabs
import ManagerTabs from "./ManagerTabs";

// Admin-level Screens
import AddProductScreen from "../screens/manager/AddProductScreen";
import EditProductScreen from "../screens/manager/EditProductScreen";
import AddUserScreen from "../screens/manager/AddUserScreen";
import EditUserScreen from "../screens/manager/EditUserScreen";
import OrdersScreen from "../screens/manager/OrdersScreen"
// Billing Screen
import BillScreen from "../screens/manager/BillScreen";
const Stack = createNativeStackNavigator();

export default function ManagerNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>

      {/* Bottom Tabs (Same as Admin) */}
      <Stack.Screen name="ManagerTabs" component={ManagerTabs} />

      {/* Order Management */}
      <Stack.Screen name="Orders" component={OrdersScreen} />

      {/* Product Management */}
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
      <Stack.Screen name="EditProduct" component={EditProductScreen} />

      {/* User Management */}
      <Stack.Screen name="AddUser" component={AddUserScreen} />
      <Stack.Screen name="EditUser" component={EditUserScreen} />
      {/* Billing / Invoice */}
      <Stack.Screen
        name="BillScreen"
        component={BillScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
