import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Stack } from "expo-router";
import { useCart } from "../src/context/cardContext";

export default function Cart() {
  // Récupère les données du panier et les fonctions de gestion du panier à partir du contexte
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();

  // Calcul du total du panier
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <>
      {/* // Met à jour le titre de la page avec "Panier" */}
      <Stack.Screen options={{ title: "Panier" }} />
      {/* // Affiche les détails du panier */}
      <View style={styles.container}>
        <Text style={styles.title}>Votre panier</Text>

        {/* // Affiche un message si le panier est vide */}
        {cart.length === 0 && <Text>Votre panier est vide.</Text>}

        <FlatList
          data={cart}
          keyExtractor={(item) => item.product.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.product.image }}
                style={styles.image}
              />

              <View style={{ flex: 1 }}>
                <Text style={styles.productTitle}>{item.product.title}</Text>
                <Text style={styles.price}>{item.product.price} €</Text>

                <View style={styles.qtyRow}>
                  <TouchableOpacity
                    onPress={() => decreaseQty(item.product.id)}
                  >
                    <Text style={styles.qtyBtn}>−</Text>
                  </TouchableOpacity>

                  {/* // Affiche la quantité actuelle du produit dans le panier */}
                  <Text style={styles.qty}>{item.quantity}</Text>

                  {/* // Bouton pour augmenter la quantité du produit dans le panier */}
                  <TouchableOpacity
                    onPress={() => increaseQty(item.product.id)}
                  >
                    <Text style={styles.qtyBtn}>+</Text>
                  </TouchableOpacity>
                </View>

                {/* // Bouton pour supprimer le produit du panier */}
                <TouchableOpacity
                  onPress={() => removeFromCart(item.product.id)}
                >
                  <Text style={styles.remove}>Supprimer</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />

            {/* // Affiche le total du panier avec un style distinctif */}  
        <View style={styles.totalBox}>
          <Text style={styles.totalText}>Total : {total.toFixed(2)} €</Text>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: "contain",
    marginRight: 15,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
  },
  price: {
    fontSize: 16,
    color: "green",
    marginBottom: 10,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  qtyBtn: {
    fontSize: 22,
    paddingHorizontal: 10,
  },
  qty: {
    fontSize: 18,
    marginHorizontal: 10,
  },
  remove: {
    color: "red",
    marginTop: 5,
  },
  totalBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#eee",
    borderRadius: 10,
  },
  totalText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
  },
});
