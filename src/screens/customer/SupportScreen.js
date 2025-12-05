import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SupportScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Support & Help</Text>
      <Text style={styles.faq}>• How to place an order?</Text>
      <Text style={styles.faq}>• Payment not updated?</Text>
      <Text style={styles.faq}>• Delivery delays?</Text>
      <Text style={styles.faq}>• How to contact dealer?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  title: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 12 },
  faq: { color: "#9ca3af", fontSize: 14, marginVertical: 6 },
});
