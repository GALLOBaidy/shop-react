import { Stack, Link } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { CartProvider, useCart } from "../src/context/cardContext";

function CartIcon() {
  const { cart } = useCart();

  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link href="/cart" asChild>
      <TouchableOpacity style={{ marginRight: 15 }}>
        <View style={{ position: "relative" }}>
          <Text style={{ fontSize: 24 }}>🛒</Text>

          {totalQty > 0 && (
            <View
              style={{
                position: "absolute",
                right: -6,
                top: -4,
                backgroundColor: "red",
                borderRadius: 10,
                paddingHorizontal: 5,
              }}
            >
              <Text style={{ color: "white", fontSize: 12 }}>{totalQty}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </Link>
  );
}

export default function Layout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerRight: () => <CartIcon />,
        }}
      />
    </CartProvider>
  );
}
