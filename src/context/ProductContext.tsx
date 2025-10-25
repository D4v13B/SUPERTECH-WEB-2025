import { createContext, useContext, useState, useEffect } from "react";
import { Category, Product } from "../data/products";
import { getProducts } from "../api/productos/getProducts";
import { getCategories } from "../api/categories/getCategories";

interface ProductContextType {
  categorias: Category[]
  products: Product[];
  loading: boolean;
  getProductById: (id: number) => Product | undefined;
  getRelatedProducts: (product: Product, count?: number) => Product[];
  getProductsByCategory: (category: string, count?: number) => Product[];
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [categorias, setCategorias] = useState<Category[]>([])

  useEffect(() => {
    async function fetchProducts() {
      const data = await getProducts();
      setProducts(
        data.map((e) => {
          return {
            ...e,
            produ_imagen:
              "https://supertechpma.com/img/productos/" + e.produ_imagen,
          };
        })
      );
      setLoading(false);
    }

    fetchProducts();
  }, []);

  useEffect(() => {
    async function fetchCategories() {
      const data = await getCategories()

      setCategorias(data)
    }

    fetchCategories()
  }, [])

  const getProductById = (id: number): Product | undefined => {
    return products.find((product) => product.produ_id === id);
  };

  const getRelatedProducts = (
    product: Product,
    count: number = 4
  ): Product[] => {
    return products
      .filter(
        (p) =>
          p.cate_nombre === product.cate_nombre &&
          p.produ_id !== product.produ_id
      )
      .slice(0, count);
  };

  // const getFeaturedProducts = (count: number = 4): Product[] => {
  //   return products.filter((product) => (product as any).isFeatured).slice(0, count);
  // };

  // const getNewArrivals = (count: number = 4): Product[] => {
  //   return products.filter((product) => (product as Prod).isNew).slice(0, count);
  // };

  // const getOnSaleProducts = (count: number = 4): Product[] => {
  //   return products.filter((product) => (product as any).isOnSale).slice(0, count);
  // };

  const getProductsByCategory = (
    category: string,
    count?: number
  ): Product[] => {
    const filtered = products.filter(
      (product) => product.cate_nombre.toLowerCase() === category.toLowerCase()
    );
    return count ? filtered.slice(0, count) : filtered;
  };

  return (
    <ProductContext.Provider
      value={{
        categorias,
        products,
        loading,
        getProductById,
        getRelatedProducts,
        getProductsByCategory,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProductContext must be used within a ProductProvider");
  }
  return context;
};
