import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import { ProductProvider } from "./context/ProductContext";
import { HomePageProvider } from "./context/HomePageContext";
import { EmpresaProvider } from "./context/EmpresaContext";

function App() {
  return (
    <Router>
      <EmpresaProvider>
        <ProductProvider>
          <HomePageProvider>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="products/:id" element={<ProductDetailPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="contact" element={<ContactPage />} />
              </Route>
            </Routes>
          </HomePageProvider>
        </ProductProvider>
      </EmpresaProvider>
    </Router>
  );
}

export default App;
