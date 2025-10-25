import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Monitor } from "lucide-react";
import HeroSlider from "../components/HeroSlider";
// import ProductGrid from "../components/ProductGrid";
// import { Product } from "../data/products";
import { useHomePageContext } from "../context/HomePageContext";
import ProductGrid from "../components/ProductGrid";
import { useProductContext } from "../context/ProductContext";
// import { getFeaturedProducts, getNewArrivals, getOnSaleProducts, getProductsByCategory } from '../data/products';

const HomePage: React.FC = () => {
  // const featuredProducts = getFeaturedProducts();
  // const newArrivals = getNewArrivals();
  // const onSaleProducts = getOnSaleProducts();
  // const tvProducts = getProductsByCategory('televisions', 2);

  // const featuredProducts: Product[] = [];
  // const newArrivals: Product[] = [];
  // const onSaleProducts: Product[] = [];
  // const tvProducts:Product[] = [];

  const { productos } = useHomePageContext();
  const { categorias } = useProductContext();

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider />
      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explora nuestras categorías
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Descubre lo último en tecnología a tráves de nuestros productos
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categorias.slice(0, 8).map((e) => (
              <Link
                to={`/products?category=${e.cate_nombre}`}
                className="group flex flex-col items-center p-6 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <div className="w-16 h-16 flex items-center justify-center bg-blue-100 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
                  <Monitor className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">
                  {e.cate_nombre}
                </h3>
                {/* <p className="text-sm text-gray-500 text-center">
                  Stunning 4K & 8K displays
                </p> */}
              </Link>
            ))}

            {/* <Link
              to="/products?category=smartphones"
              className="group flex flex-col items-center p-6 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-blue-100 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
                <Smartphone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                Smartphones
              </h3>
              <p className="text-sm text-gray-500 text-center">
                Cutting-edge mobile tech
              </p>
            </Link> */}

            {/* <Link
              to="/products?category=computers"
              className="group flex flex-col items-center p-6 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-blue-100 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
                <Cpu className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                Computers
              </h3>
              <p className="text-sm text-gray-500 text-center">
                Powerful laptops & desktops
              </p>
            </Link> */}

            {/* <Link
              to="/products?category=audio"
              className="group flex flex-col items-center p-6 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-blue-100 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
                <Headphones className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">Audio</h3>
              <p className="text-sm text-gray-500 text-center">
                Immersive sound experiences
              </p>
            </Link> */}
          </div>
        </div>
      </section>
      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <ProductGrid
            products={productos}
            title="Productos Destacados"
            subtitle="Descubre nuestra cuidada selección de productos tecnológicos de última generación."
          />
          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              View All Products <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      {/* TV Showcase */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="lg:w-1/2">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Sala moderna con televisión SuperTech"
                  className="rounded-lg shadow-lg"
                />
                <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white py-4 px-6 rounded-lg shadow-lg transform rotate-3 z-10">
                  <p className="text-xl font-bold">Ahorra hasta un 20%</p>
                  <p className="text-sm">En televisores seleccionados</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Transforma tu entretenimiento en casa
              </h2>
              <p className="text-gray-600 mb-6">
                Disfruta de imágenes impresionantes y sonido envolvente con
                nuestra gama de televisores SuperTech. Desde una resolución 4K
                increíble hasta funciones inteligentes que conectan todo tu
                hogar, nuestros televisores ofrecen la mejor experiencia visual.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex">
                  <div className="flex-shrink-0 mr-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                      {/* Ícono opcional */}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">
                      Tecnología Quantum Dot
                    </h4>
                    <p className="text-gray-600">
                      Colores vibrantes y contrastes profundos
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                      {/* Ícono opcional */}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">
                      Integración con el hogar inteligente
                    </h4>
                    <p className="text-gray-600">
                      Controla tu TV y dispositivos conectados con comandos de
                      voz
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                      {/* Ícono opcional */}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">
                      Modo Juego Pro
                    </h4>
                    <p className="text-gray-600">
                      Baja latencia y jugabilidad fluida para gamers
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-x-4">
                <Link
                  to="/products?category=televisores"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-block"
                >
                  Explorar televisores
                </Link>
                <Link
                  to="/products/1"
                  className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors inline-block"
                >
                  Ver modelo destacado
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* New Arrivals */}
      {/* <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <ProductGrid
            products={newArrivals}
            title="New Arrivals"
            subtitle="Be the first to experience our latest technological innovations"
          />
          <div className="text-center mt-10">
            <Link
              to="/products?new=true"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              View All New Arrivals <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section> */}
      {/* Special Offers */}
      {/* <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Special Offers
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get incredible deals on top-rated products with limited-time
              special offers and exclusive bundles.
            </p>
          </div>

          <ProductGrid products={onSaleProducts} />
        </div>
      </section> */}
      {/* Newsletter */}
      {/* <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Stay updated with SuperTech
            </h2>
            <p className="text-blue-100 mb-8">
              Subscribe to our newsletter to receive the latest product updates,
              exclusive offers, and tech tips.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-blue-200 mt-4">
              By subscribing, you agree to our Privacy Policy and consent to
              receive marketing emails.
            </p>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default HomePage;
