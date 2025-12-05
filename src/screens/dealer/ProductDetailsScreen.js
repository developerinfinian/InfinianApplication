// src/screens/customer/ProductDetailsScreen.js
import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import client from "../../api/client";
import { AuthContext } from "../../context/AuthContext";

export default function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const { auth } = useContext(AuthContext);
  const [qty, setQty] = useState(1);

  const increaseQty = () => {
    if (qty < product.stockQty) setQty((prev) => prev + 1);
  };

  const decreaseQty = () => {
    if (qty > 1) setQty((prev) => prev - 1);
  };

  const ensureLoggedIn = () => {
    if (!auth?.token) {
      Alert.alert("Login Required", "Please login again to continue.");
      return false;
    }
    return true;
  };

  // ➕ Add to Cart (API)
  const handleAddToCart = async () => {
    if (!ensureLoggedIn()) return;
    if (product.stockQty <= 0) {
      return Alert.alert("Out of Stock", "This product is not available.");
    }

    try {
      await client.post(
        "/api/cart/add",
        {
          productId: product._id,
          qty,
        },
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );

      Alert.alert("Added to Cart", `${qty} x ${product.name} added.`);
    } catch (err) {
      console.log("Add to cart error:", err?.response?.data || err.message);
      Alert.alert(
        "Error",
        err?.response?.data?.message || "Failed to add to cart."
      );
    }
  };

  // 🛒 Buy Now = Add to cart → Place Order → Navigate to Orders
  const handleBuyNow = async () => {
    if (!ensureLoggedIn()) return;
    if (product.stockQty <= 0) {
      return Alert.alert("Out of Stock", "This product is not available.");
    }

    try {
      // 1) Add product to cart
      await client.post(
        "/api/cart/add",
        {
          productId: product._id,
          qty,
        },
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );

      // 2) Place order
      const res = await client.post(
        "/api/orders/create",
        {},
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );

      Alert.alert("Order Placed", "Your order has been placed successfully!", [
        {
          text: "View Orders",
          onPress: () => navigation.navigate("Orders"),
        },
        { text: "OK" },
      ]);
    } catch (err) {
      console.log("Buy Now Error:", err?.response?.data || err.message);
      Alert.alert(
        "Error",
        err?.response?.data?.message || "Failed to place order."
      );
    }
  };

  // Handle image URL or base64
  const getImageUri = () => {
    if (!product.imageUrl) {
      return "https://via.placeholder.com/300?text=No+Image";
    }

    if (product.imageUrl.startsWith("data:")) {
      return product.imageUrl;
    }

    if (product.imageUrl.length > 100 && !product.imageUrl.startsWith("http")) {
      return `data:image/jpeg;base64,${product.imageUrl}`;
    }

    return product.imageUrl;
  };

  return (
    <ScrollView style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Product Image */}
      <Image source={{ uri: getImageUri() }} style={styles.productImage} />

      {/* Details */}
      <View style={styles.detailsBox}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>₹ {product.price}</Text>

        {product.category ? (
          <Text style={styles.category}>Category: {product.category}</Text>
        ) : null}

        <Text
          style={[
            styles.stock,
            {
              color:
                product.stockQty <= 0
                  ? "#ef4444"
                  : product.stockQty < 10
                  ? "#facc15"
                  : "#22c55e",
            },
          ]}
        >
          Stock: {product.stockQty > 0 ? product.stockQty : "Out of Stock"}
        </Text>

        <Text style={styles.descriptionTitle}>Description</Text>
        <Text style={styles.description}>
          {product.description || "No description available."}
        </Text>

        {/* Quantity Control */}
        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyBtn} onPress={decreaseQty}>
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.qtyValue}>{qty}</Text>

          <TouchableOpacity style={styles.qtyBtn} onPress={increaseQty}>
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Add to Cart */}
        <TouchableOpacity
          style={[
            styles.cartBtn,
            product.stockQty === 0 && { backgroundColor: "#6b7280" },
          ]}
          onPress={handleAddToCart}
          disabled={product.stockQty === 0}
        >
          <Text style={styles.cartBtnText}>
            {product.stockQty === 0 ? "Out of Stock" : "Add to Cart"}
          </Text>
        </TouchableOpacity>

        {/* Buy Now */}
        <TouchableOpacity
          style={[styles.cartBtn, styles.buyNowBtn]}
          onPress={handleBuyNow}
          disabled={product.stockQty === 0}
        >
          <Text style={styles.cartBtnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  backBtn: {
    marginTop: 45,
    marginLeft: 14,
    position: "absolute",
    zIndex: 10,
  },
  productImage: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
  },
  detailsBox: {
    backgroundColor: "#1e293b",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    marginTop: -20,
  },
  name: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  price: {
    color: "#22c55e",
    fontSize: 20,
    fontWeight: "700",
    marginVertical: 6,
  },
  category: { color: "#9ca3af", fontSize: 14 },
  stock: {
    fontSize: 14,
    marginVertical: 6,
    fontWeight: "600",
  },
  descriptionTitle: {
    color: "#fff",
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 4,
  },
  description: {
    color: "#cbd5e1",
    lineHeight: 20,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  qtyBtn: {
    backgroundColor: "#334155",
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: { fontSize: 20, color: "#fff" },
  qtyValue: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginHorizontal: 14,
  },
  cartBtn: {
    marginTop: 20,
    backgroundColor: "#3b82f6",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buyNowBtn: {
    backgroundColor: "#22c55e",
    marginTop: 10,
  },
  cartBtnText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "700",
  },
});
