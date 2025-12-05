import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CustomerTabs from "./CustomerTabs";
import ProductDetailsScreen from "../screens/customer/ProductDetailsScreen";

const Stack = createNativeStackNavigator();

export default function CustomerNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CustomerTabs" component={CustomerTabs} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
    </Stack.Navigator>
  );
}
