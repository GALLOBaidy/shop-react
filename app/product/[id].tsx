import { useLocalSearchParams, Stack } from "expo-router";
import { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  Animated,
} from "react-native";
import { Product } from "../../src/types/Products";
import { getProductById } from "../../src/services/products";
import { useCart } from "../../src/context/cardContext";

export default function ProductDetails() {
  const { id } = useLocalSearchParams(); // récupère l'id dans l'URL
  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();
  // Référence pour l'animation de l'image qui vole vers le panier
  const anim = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const [showAnim, setShowAnim] = useState(false);

  // Charge les détails du produit à partir de l'API lorsque le composant est monté ou lorsque l'id change
  useEffect(() => {
    const load = async () => {
      if (!id) return;
      const data = await getProductById(Number(id));
      setProduct(data);
    };

    // Appelle la fonction de chargement
    load();
  }, [id]);

  // Affiche un message de chargement tant que les données du produit ne sont pas encore disponibles
  if (!product) {
    return <Text>Chargement...</Text>;
  }

  // Fonction pour démarrer l'animation de l'image qui vole vers le panier
  const startAnimation = () => {
    setShowAnim(true); // Position de départ (au centre du bouton)
    anim.setValue({ x: 0, y: 0 });
    Animated.timing(anim, {
      toValue: { x: 150, y: -600 }, // 👉 direction du panier (à ajuster selon ton header)
      duration: 600,
      useNativeDriver: true,
    }).start(() => {
      setShowAnim(false);
    });
  };
  // Fonction pour gérer l'ajout au panier avec l'animation
  const handleAdd = () => {
    startAnimation();
    addToCart(product);
  };
  return (
    <>
      {/* Met à jour le titre de la page avec le nom du produit */}
      <Stack.Screen options={{ title: product.title }} />
      {/* // Affiche les détails du produit */}
      <View style={styles.container}>
        {/* Animation de l'image */}
        {showAnim && (
          <Animated.Image
            source={{ uri: product.image }}
            style={[
              styles.flyingImage,
              { transform: anim.getTranslateTransform() },
            ]}
          />
        )}
        <Image source={{ uri: product.image }} style={styles.image} />
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{product.price} €</Text>
        <Text style={styles.description}>{product.description}</Text>
        {/* // Bouton pour ajouter le produit au panier */}
        <Pressable style={styles.addButton}  onPress={handleAdd}>
          <Text style={styles.addButtonText}>Ajouter au panier</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
  },
  image: {
    width: "100%",
    height: 250,
    resizeMode: "contain",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  price: {
    fontSize: 20,
    color: "green",
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    marginBottom: 20,
  },
  addButton: {
    backgroundColor: "#ff7f00",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  addButtonText: { color: "white", fontSize: 16, fontWeight: "bold" },

  flyingImage: {
    width: 60,
    height: 60,
    position: "absolute",
    left: 150, // position de départ horizontale
    bottom: 120, // position de départ verticale
    borderRadius: 10,
    zIndex: 999,
  },
});
