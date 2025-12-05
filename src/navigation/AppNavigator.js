// src/navigation/AppNavigator.js
import React, { useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AuthContext } from "../context/AuthContext";

// Auth Screens
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import ForgotPasswordScreen from "../screens/ForgotPasswordScreen";

// Role Based Navigators
import AdminNavigator from "./AdminNavigator";
import ManagerNavigator from "./ManagerNavigator"; // ➜ ADD THIS
import DealerNavigator from "./DealerNavigator";
import CustomerNavigator from "./CustomerNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { auth } = useContext(AuthContext);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!auth?.token ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        </>
      ) : auth?.user?.role === "ADMIN" ? (

        <Stack.Screen name="AdminStack" component={AdminNavigator} />

      ) : auth?.user?.role === "MANAGER" ? (

        <Stack.Screen name="ManagerStack" component={ManagerNavigator} />

      ) : auth?.user?.role === "DEALER" ? (

        <Stack.Screen name="DealerStack" component={DealerNavigator} />

      ) : (
        <Stack.Screen name="CustomerStack" component={CustomerNavigator} />
      )}
    </Stack.Navigator>
  );
}
