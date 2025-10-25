import { Category } from "../../data/products";
import { apiFetch } from "../apiConfig";

export async function getCategories(): Promise<Category[]>{
  
  return apiFetch("categorias.php")
}