// src/navigation/AdminNavigator.js

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Tab Navigator for Admin
import AdminTabs from "./AdminTabs";

// Product Screens
import AddProductScreen from "../screens/admin/AddProductScreen";
import EditProductScreen from "../screens/admin/EditProductScreen";

// User Screens
import AddUserScreen from "../screens/admin/AddUserScreen";
import EditUserScreen from "../screens/admin/EditUserScreen";

// Billing Screen
import BillScreen from "../screens/admin/BillScreen";

const Stack = createNativeStackNavigator();

export default function AdminNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>

      {/* Dashboard Tabs */}
      <Stack.Screen name="AdminTabs" component={AdminTabs} />

      {/* Product CRUD */}
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
      <Stack.Screen name="EditProduct" component={EditProductScreen} />

      {/* User CRUD */}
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
