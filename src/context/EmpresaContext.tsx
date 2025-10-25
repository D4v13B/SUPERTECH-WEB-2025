import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { InfoEmpresa } from "../data/empresa";
import { getEmpresaInfo } from "../api/empresa/getEmpresaInfo";

// Context
interface EmpresaContextProps {
  infoEmpresa: InfoEmpresa | null;
  setInfoEmpresa: React.Dispatch<React.SetStateAction<InfoEmpresa | null>>;
  loading: boolean;
}

const EmpresaContext = createContext<EmpresaContextProps | undefined>(
  undefined
);

// Provider
export const EmpresaProvider = ({ children }: { children: ReactNode }) => {
  const [infoEmpresa, setInfoEmpresa] = useState<InfoEmpresa | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchEmpresa() {
      try {
        const res = await getEmpresaInfo()
        setInfoEmpresa(res);
      } catch (error) {
        console.error("Error fetching empresa:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchEmpresa();
  }, []);

  return (
    <EmpresaContext.Provider value={{ infoEmpresa, setInfoEmpresa, loading }}>
      {children}
    </EmpresaContext.Provider>
  );
};

// Hook
export const useEmpresa = () => {
  const context = useContext(EmpresaContext);
  if (!context) {
    throw new Error("useEmpresa debe usarse dentro de un EmpresaProvider");
  }
  return context;
};
