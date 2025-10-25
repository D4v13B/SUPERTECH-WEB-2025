import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronRight, AlertCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";
import ProductGrid from "../components/ProductGrid";
import { useProductContext } from "../context/ProductContext";
import { Product } from "../data/products";
import { useEmpresa } from "../context/EmpresaContext";

const WhatsAppButton = () => {
  // const phone = "50761234567"; // reemplaza por tu número sin "+" ni espacios
  const message = encodeURIComponent(
    "¡Hola! Estoy interesado en este producto."
  );

  const { infoEmpresa } = useEmpresa();
  const link = `https://wa.me/${infoEmpresa?.empresa.empr_whatsapp}?text=${message}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white text-lg font-semibold rounded-lg shadow-md transition-all duration-300 ease-in-out hover:scale-105 focus:ring-2 focus:ring-green-400 focus:outline-none"
    >
      <Phone className="text-2xl" />
      Comprar en WhatsApp
    </a>
  );
};

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>("");
  // const [quantity, setQuantity] = useState(1);
  // const [activeTab, setActiveTab] = useState("description");

  const { getProductById, getRelatedProducts } = useProductContext();

  useEffect(() => {
    if (id) {
      const productId = parseInt(id);
      const foundProduct = getProductById(productId);

      if (foundProduct) {
        setProduct(foundProduct);
        setSelectedImage(foundProduct.produ_imagen);
        setRelatedProducts(getRelatedProducts(foundProduct));
      }
    }

    // Reset scroll position when product changes
    window.scrollTo(0, 0);
  }, [id]);

  // const increaseQuantity = () => {
  //   if (product && quantity < parseFloat(product.total_stock)) {
  //     setQuantity(quantity + 1);
  //   }
  // };

  // const decreaseQuantity = () => {
  //   if (quantity > 1) {
  //     setQuantity(quantity - 1);
  //   }
  // };

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <AlertCircle className="w-16 h-16 mx-auto text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Product Not Found
        </h2>
        <p className="text-gray-600 mb-8">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Link
          to="/products"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Browse All Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-1" />
            <Link
              to="/products"
              className="hover:text-blue-600 transition-colors"
            >
              Products
            </Link>
            <ChevronRight className="w-4 h-4 mx-1" />
            <Link
              to={`/products?category=${product.cate_nombre}`}
              className="hover:text-blue-600 transition-colors capitalize"
            >
              {product.cate_nombre}
            </Link>
            <ChevronRight className="w-4 h-4 mx-1" />
            <span className="text-gray-900 font-medium truncate">
              {product.produ_nombre}
            </span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Product Images */}
            <div className="lg:w-1/2">
              <div className="mb-4 bg-gray-50 rounded-lg overflow-hidden">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  src={selectedImage}
                  alt={product.produ_nombre}
                  className="w-full h-80 md:h-96 object-contain p-4"
                />
              </div>

              {/* {product.images && product.images.length > 1 && ( */}
              <div className="grid grid-cols-4 gap-4">
                {/* {product.images.map((img, index) => ( */}
                <button
                  onClick={() => setSelectedImage(product.produ_imagen)}
                  className={`h-20 border rounded-lg overflow-hidden ${
                    selectedImage === product.produ_imagen
                      ? "border-blue-600 ring-2 ring-blue-600 ring-opacity-30"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={product.produ_imagen}
                    alt={`${product.produ_nombre}`}
                    className="w-full h-full object-contain"
                  />
                </button>
                {/* ))} */}
              </div>
              {/* )} */}
            </div>

            {/* Product Info */}
            <div className="lg:w-1/2">
              {/* <div className="flex flex-wrap gap-2 mb-3">
                {product.isNew && (
                  <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                    New
                  </span>
                )}
                {product.isOnSale && (
                  <span className="px-3 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                    Sale
                  </span>
                )}
                <span className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full capitalize">
                  {product.category}
                </span>
              </div>*/}

              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.produ_nombre}
              </h1>

              {/* <div className="flex items-center mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-700 ml-2">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-gray-500 ml-1">
                  ({product.reviewCount} reviews)
                </span>
              </div> */}

              <div className="mb-6">
                {parseFloat(product.produ_precio_descuento) > 0 ? (
                  <div className="flex items-baseline">
                    <span className="text-3xl font-bold text-green-600">
                      ${parseFloat(product.produ_precio).toFixed(2)}
                    </span>
                    <span className="text-lg text-gray-500 line-through ml-2">
                      ${parseFloat(product.produ_precio_descuento).toFixed(2)}
                    </span>
                    <span className="ml-2 px-2 py-1 bg-red-100 text-green-800 text-sm font-medium rounded">
                      Save $
                      {(
                        parseFloat(product.produ_precio_descuento) -
                        parseFloat(product.produ_precio)
                      ).toFixed(2)}
                    </span>
                  </div>
                ) : (
                  <span className="text-3xl font-bold text-gray-900">
                    ${parseFloat(product.produ_precio).toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-gray-700 mb-6">{product.produ_descripcion}</p>

              {/* Stock status */}
              <div className="flex items-center mb-6">
                {parseInt(product.total_stock) > 0 ? (
                  <>
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-green-700 font-medium">In Stock</span>
                    <span className="text-gray-500 ml-1">
                      ({product.total_stock} available)
                    </span>
                  </>
                ) : (
                  <>
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                    <span className="text-red-700 font-medium">
                      Out of Stock
                    </span>
                  </>
                )}
              </div>

              <div className="flex justify-center w-100">
                <WhatsAppButton />
              </div>

              {/* Features list */}
              {/* {product.features && (
                <div className="mb-6">
                  <h3 className="font-medium text-gray-900 mb-2">
                    Key Features:
                  </h3>
                  <ul className="space-y-1">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )} */}

              {/* Add to cart */}
              {/* <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex border rounded-lg overflow-hidden">
                  <button
                    onClick={decreaseQuantity}
                    className="w-10 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <div className="w-14 flex items-center justify-center border-x">
                    {quantity}
                  </div>
                  <button
                    onClick={increaseQuantity}
                    className="w-10 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors"
                    disabled={parseFloat(product.total_stock) <= quantity}
                  >
                    +
                  </button>
                </div>

                <button className="flex-grow px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </button>

                <button className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  <Heart className="w-6 h-6 text-gray-700" />
                </button>

                <button className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="w-6 h-6 text-gray-700" />
                </button>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      {/* <section className="py-12 bg-gray-50"> */}
      {/* <div className="container mx-auto px-4"> */}
      {/* <div className="border-b mb-8">
            <div className="flex flex-wrap -mb-px">
              <button
                onClick={() => setActiveTab("description")}
                className={`inline-block py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === "description"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab("specifications")}
                className={`inline-block py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === "specifications"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`inline-block py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === "reviews"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Reviews ({product.reviewCount})
              </button>
            </div>
          </div> */}

      {/* Tab Content */}
      <div>
        {/* {activeTab === "description" && ( */}
        {/* // <div className="bg-white rounded-lg shadow-sm p-6"> */}
        {/* <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Product Description
                </h3>
                <p className="text-gray-700 mb-6">{product.description}</p> */}

        {/* {product.features && (
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-3">
                      Features
                    </h4>
                    <ul className="space-y-2 mb-6">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )} */}
        {/* </div> */}
        {/* )} */}

        {/* {activeTab === "specifications" && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Technical Specifications
                </h3>

                {product.specs ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="border-b pb-3">
                        <div className="text-sm text-gray-500">{key}</div>
                        <div className="font-medium">{value}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">
                    No specifications available for this product.
                  </p>
                )}
              </div>
            )} */}

        {/* {activeTab === "reviews" && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Customer Reviews
                </h3>

                <div className="flex flex-col md:flex-row gap-8 mb-8">
                  <div className="md:w-1/3">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-gray-900 mb-2">
                        {product.rating.toFixed(1)}
                      </div>
                      <div className="flex justify-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(product.rating)
                                ? "text-yellow-500 fill-yellow-500"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-500">
                        Based on {product.reviewCount} reviews
                      </p>
                    </div>
                  </div>

                  <div className="md:w-2/3">
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((star) => {
                        const percentage =
                          star === 5
                            ? 65
                            : star === 4
                            ? 25
                            : star === 3
                            ? 7
                            : star === 2
                            ? 2
                            : 1;

                        return (
                          <div key={star} className="flex items-center">
                            <div className="w-12 text-right">{star} stars</div>
                            <div className="w-full ml-4">
                              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-yellow-500"
                                  style={{ width: `${percentage}%` }}
                                ></div>
                              </div>
                            </div>
                            <div className="w-12 ml-4 text-gray-500 text-sm">
                              {percentage}%
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      Write a Review
                    </button>
                  </div>
                </div>

                {/* Sample reviews (fake data) */}
        {/* <div className="space-y-6">
                  <div className="border-t pt-6">
                    <div className="flex justify-between mb-2">
                      <div>
                        <h4 className="font-medium">John D.</h4>
                        <div className="text-sm text-gray-500">
                          Verified Purchase
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">3 weeks ago</div>
                    </div>

                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < 5
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>

                    <h5 className="font-medium mb-2">
                      Excellent product, exceeded expectations!
                    </h5>
                    <p className="text-gray-700">
                      This product has been amazing from day one. The quality is
                      top-notch and the performance is beyond what I expected. I
                      would definitely recommend it to anyone looking for a
                      reliable device.
                    </p>
                  </div>

                  <div className="border-t pt-6">
                    <div className="flex justify-between mb-2">
                      <div>
                        <h4 className="font-medium">Sarah M.</h4>
                        <div className="text-sm text-gray-500">
                          Verified Purchase
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">1 month ago</div>
                    </div>

                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < 4
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>

                    <h5 className="font-medium mb-2">
                      Great value for the price
                    </h5>
                    <p className="text-gray-700">
                      I'm really impressed with the features and quality for
                      this price point. Setup was a breeze and everything works
                      exactly as advertised. Only giving 4 stars because the
                      battery life could be a bit better.
                    </p>
                  </div>
                </div> */}
      </div>
      {/* )} */}
      {/* </div> */}
      {/* </div> */}
      {/* </section> */}

      {/* Related Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <ProductGrid
            products={relatedProducts}
            title="Te podría Gustar"
            subtitle="Checkea estos productos relacionados, puede que te interesen"
          />
        </div>
      </section>
    </div>
  );
};

export default ProductDetailPage;
