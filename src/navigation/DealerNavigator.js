import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DealerTabs from "./DealerTabs";
import ProductDetailsScreen from "../screens/dealer/ProductDetailsScreen";


const Stack = createNativeStackNavigator();

export default function DealerNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Dealer tab navigation */}
      <Stack.Screen name="DealerTabs" component={DealerTabs} />
       <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
    </Stack.Navigator>
  );
}
