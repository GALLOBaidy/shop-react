import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Pressable,
} from "react-native";
import { Link, Stack } from "expo-router";
import { Product } from "../src/types/Products";
import { getProducts } from "../src/services/products";

export default function Index() {
  // État pour stocker la liste des produits
  const [products, setProducts] = useState<Product[]>([]);

  // Charge les produits à partir de l'API lorsque le composant est monté
  useEffect(() => {
    const load = async () => {
      const data = await getProducts();
      setProducts(data);
    };

    // Appelle la fonction de chargement des produits
    load();
  }, []);

  return (
    <>
      {/* Met à jour le titre de la page avec "Accueil" */}
      <Stack.Screen options={{ title: "Accueil" }} />
      {/* Affiche la liste des produits */}
      <View style={styles.container}>
        <FlatList
          data={products}
          numColumns={2}
          columnWrapperStyle={styles.row}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            // Chaque produit est un lien vers sa page de détails
            <Link href={`/product/${item.id}`} asChild>
              {/* Affichage du produit dans une carte */}
              <Pressable style={styles.card}>
                {/* Affichage de l'image, du titre et du prix du produit */}
                <Image source={{ uri: item.image }} style={styles.image} />
                {/* // Limite le titre à 2 lignes pour éviter les débordements */}
                <Text style={styles.title} numberOfLines={2}>
                  {item.title}
                </Text>
                {/* // Affiche le prix du produit avec le symbole euro */}
                <Text style={styles.price}>{item.price} €</Text>
              </Pressable>
            </Link>
          )}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f2f2f2",
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "white",
    width: "48%",
    borderRadius: 10,
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3, // ombre Android
    shadowColor: "#000", // ombre iOS
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: "contain",
    marginBottom: 10,
  },
  title: {
    fontWeight: "600",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 5,
  },
  price: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
  },
});
