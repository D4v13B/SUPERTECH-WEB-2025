import { Product } from "../../data/products";
import { apiFetch } from "../apiConfig";

export async function getProducts():Promise<Product[]> {
  return await apiFetch("productos_categorias.php")
}