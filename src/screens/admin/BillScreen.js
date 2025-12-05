import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import client from "../../api/client";

export default function BillScreen({ route }) {
  const { order } = route.params;

  const [items, setItems] = useState([]);
  const [discount, setDiscount] = useState(0);
  const [shippingCharge, setShippingCharge] = useState(0);

  useEffect(() => {
    const formatted = order.items.map((i) => ({
      id: i.product._id,
      name: i.product.name,
      qty: i.qty,
      price: i.product.price,
      amount: Number(i.qty) * Number(i.product.price),
    }));
    setItems(formatted);
  }, []);

  const updateAmount = (index) => {
    const updated = [...items];
    updated[index].amount = updated[index].qty * updated[index].price;
    setItems(updated);
  };

  const subtotal = items.reduce((a, b) => a + b.amount, 0);
  const total = subtotal - Number(discount) + Number(shippingCharge);

  const saveBill = async () => {
    try {
      await client.post(`/api/bill/save/${order._id}`, {
        items,
        subtotal,
        discount,
        shippingCharge,
        totalAmount: total,
      });
      Alert.alert("Success", "Bill saved successfully!");
    } catch (err) {
      Alert.alert("Error", "Failed to save bill");
    }
  };

  const generatePDF = async () => {
    const html = `
      <html>
      <body>
        <h1>Invoice</h1>
        <p>Customer: ${order.user.name}</p>
        <p>Phone: ${order.user.phone}</p>

        <table border="1" cellpadding="6" cellspacing="0">
          <tr><th>Product</th><th>Qty</th><th>Price</th><th>Amount</th></tr>
          ${items
            .map(
              (i) =>
                `<tr>
                    <td>${i.name}</td>
                    <td>${i.qty}</td>
                    <td>${i.price}</td>
                    <td>${i.amount}</td>
                </tr>`
            )
            .join("")}
        </table>

        <h3>Subtotal: ₹ ${subtotal}</h3>
        <h3>Discount: ₹ ${discount}</h3>
        <h3>Shipping: ₹ ${shippingCharge}</h3>
        <h2>Total: ₹ ${total}</h2>

      </body>
      </html>
    `;

    const file = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(file.uri);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Invoice</Text>

      {items.map((item, index) => (
        <View key={index} style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>{item.name}</Text>
            <TextInput
              style={styles.input}
              value={String(item.price)}
              onChangeText={(v) => {
                const updated = [...items];
                updated[index].price = Number(v);
                setItems(updated);
                updateAmount(index);
              }}
            />

            <TextInput
              style={styles.input}
              value={String(item.qty)}
              onChangeText={(v) => {
                const updated = [...items];
                updated[index].qty = Number(v);
                setItems(updated);
                updateAmount(index);
              }}
            />
            <Text>Amount: ₹ {item.amount}</Text>
          </View>
        </View>
      ))}

      <Text style={styles.totalText}>Subtotal: ₹ {subtotal}</Text>

      <Text style={styles.label}>Discount</Text>
      <TextInput
        style={styles.input}
        value={String(discount)}
        onChangeText={(v) => setDiscount(v)}
      />

      <Text style={styles.label}>Shipping Charge</Text>
      <TextInput
        style={styles.input}
        value={String(shippingCharge)}
        onChangeText={(v) => setShippingCharge(v)}
      />

      <Text style={styles.totalFinal}>Total: ₹ {total}</Text>

      <TouchableOpacity style={styles.btn} onPress={saveBill}>
        <Text style={styles.btnText}>Save Bill</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.downloadBtn} onPress={generatePDF}>
        <Text style={styles.btnText}>Download / Share PDF</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#0f172a", padding: 16 },
  header: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 10 },
  row: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  label: { color: "#fff", marginBottom: 4 },
  input: {
    backgroundColor: "#334155",
    color: "#fff",
    padding: 8,
    borderRadius: 6,
    marginBottom: 6,
  },
  totalText: { color: "#fff", fontSize: 16, marginTop: 10 },
  totalFinal: {
    color: "#22c55e",
    fontSize: 20,
    fontWeight: "700",
    marginVertical: 10,
  },
  btn: {
    backgroundColor: "#3b82f6",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
  downloadBtn: {
    backgroundColor: "#16a34a",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "700" },
});
