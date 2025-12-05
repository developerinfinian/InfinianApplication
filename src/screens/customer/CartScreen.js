import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import { AuthContext } from "../../context/AuthContext";
import client from "../../api/client";
import { Ionicons } from "@expo/vector-icons";

export default function CartScreen({ navigation }) {
  const { auth } = useContext(AuthContext);

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================================
  // FETCH CART ITEMS
  // ================================
  const fetchCart = async () => {
    try {
      const res = await client.get("/api/cart", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });

      setCart(res.data.items || []);
    } catch (err) {
      console.log("Cart Fetch Error:", err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ================================
  // UPDATE QTY (INCREASE / DECREASE)
  // ================================
  const updateQty = async (productId, type) => {
    try {
      const res = await client.put(
        `/api/cart/update`,
        { productId, type },
        { headers: { Authorization: `Bearer ${auth?.token}` } }
      );

      setCart(res.data.items);
    } catch (err) {
      console.log("Qty Update Error:", err.response?.data || err);
    }
  };

  // ================================
  // REMOVE FROM CART
  // ================================
  const removeItem = async (productId) => {
    try {
      const res = await client.delete(`/api/cart/${productId}`, {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });

      setCart(res.data.items);
    } catch (err) {
      console.log("Remove Error:", err.response?.data || err);
    }
  };

  // ================================
  // CART TOTAL
  // ================================
  const total =
    cart.reduce((sum, i) => sum + i.product.price * i.qty, 0) || 0;

  // ================================
  // EMPTY CART UI
  // ================================
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ color: "#fff", marginTop: 10 }}>Loading Cart...</Text>
      </View>
    );
  }

  if (!cart.length) {
    return (
      <View style={styles.center}>
        <Ionicons name="cart-outline" size={80} color="#64748b" />
        <Text style={{ color: "#94a3b8", marginTop: 10, fontSize: 16 }}>
          Your cart is empty
        </Text>

        <TouchableOpacity
          style={styles.shopNowBtn}
          onPress={() => navigation.navigate("Products")}
        >
          <Text style={styles.shopNowText}>Shop Now</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ================================
  // RENDER CART ITEM
  // ================================
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{
          uri:
            item.product.image ||
            "https://cdn-icons-png.flaticon.com/512/679/679922.png",
        }}
        style={styles.image}
      />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.product.name}</Text>
        <Text style={styles.price}>₹{item.product.price}</Text>

        {/* QTY BUTTONS */}
        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => updateQty(item.product._id, "dec")}
          >
            <Ionicons name="remove" size={20} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.qty}>{item.qty}</Text>

          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => updateQty(item.product._id, "inc")}
          >
            <Ionicons name="add" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* REMOVE BUTTON */}
      <TouchableOpacity onPress={() => removeItem(item.product._id)}>
        <Ionicons name="trash-outline" size={24} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        renderItem={renderItem}
        keyExtractor={(i) => i.product._id}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* FOOTER TOTAL + CHECKOUT */}
      <View style={styles.footer}>
        <Text style={styles.totalText}>Total: ₹{total}</Text>

        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() =>
            navigation.navigate("Checkout", { cart, total })
          }
        >
          <Text style={styles.checkoutText}>Proceed to Checkout →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ===========================================
                STYLES
=========================================== */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 12 },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  card: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
  },

  image: { width: 70, height: 70, borderRadius: 10, marginRight: 12 },

  name: { color: "#fff", fontSize: 16, fontWeight: "600" },
  price: { color: "#38bdf8", fontSize: 14, marginTop: 4 },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  qtyBtn: {
    backgroundColor: "#3b82f6",
    padding: 6,
    borderRadius: 6,
  },

  qty: {
    color: "#fff",
    paddingHorizontal: 12,
    fontSize: 16,
    fontWeight: "600",
  },

  shopNowBtn: {
    marginTop: 20,
    backgroundColor: "#3b82f6",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },

  shopNowText: { color: "#fff", fontSize: 16, fontWeight: "700" },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#1e293b",
    padding: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  totalText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  checkoutBtn: {
    backgroundColor: "#10b981",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
