import React, { createContext, useContext, useEffect, useState } from "react";
import {
  HomePageInfo,
  Banner,
  Brand,
  CateMadre,
  Product,
} from "./../data/products";
import { getHomePageInfo } from "../api/homepage/getHomePage"; // reemplaza con tu función real

interface HomePageContextType {
  homeInfo: HomePageInfo | null;
  loading: boolean;
  banners: Banner[];
  cateMadre: CateMadre[];
  productos: Product[];
  brands: Brand[];
}

const HomePageContext = createContext<HomePageContextType | undefined>(
  undefined
);

export const HomePageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [homeInfo, setHomeInfo] = useState<HomePageInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchHomeInfo = async () => {
      try {
        const data = await getHomePageInfo();
        setHomeInfo(data);
      } catch (error) {
        console.error("Error fetching home info:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeInfo();
  }, []);

  return (
    <HomePageContext.Provider
      value={{
        homeInfo,
        loading,
        banners:
          homeInfo?.banners.map((e) => ({
            ...e,
            imse_ref: "https://supertechpma.com/img/slider/" + e.imse_ref,
          })) || [],
        cateMadre: homeInfo?.cate_madre || [],
        productos: homeInfo?.productos?.flatMap(e => e.productos.map(p => ({...p, produ_imagen: `https://supertechpma.com/img/productos/${p.produ_imagen}`}))) || [],
        brands: homeInfo?.brands || [],
      }}
    >
      {children}
    </HomePageContext.Provider>
  );
};

export const useHomePageContext = (): HomePageContextType => {
  const context = useContext(HomePageContext);
  if (!context) {
    throw new Error(
      "useHomePageContext must be used within a HomePageProvider"
    );
  }
  return context;
};
