import { Product } from "../types/Products";

// Fonction pour récupérer tous les produits depuis l'API
export async function getProducts(): Promise<Product[]> {
  const response = await fetch("https://fakestoreapi.com/products");
  const data: Product[] = await response.json();
  return data;
}

// Fonction pour récupérer un produit spécifique par son ID depuis l'API
export async function getProductById(id: number): Promise<Product> {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  const data: Product = await response.json();
  return data;
}