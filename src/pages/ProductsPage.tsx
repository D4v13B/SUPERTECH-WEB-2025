import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  SearchIcon,
  Filter,
  ChevronDown,
  ChevronUp,
  Grid,
  List,
} from "lucide-react";
import ProductGrid from "../components/ProductGrid";
import { Category, Product } from "../data/products";
import { useProductContext } from "../context/ProductContext";

const ProductsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const { categorias } = useProductContext();

  // Get filter values from URL
  const categoryFromUrl = queryParams.get("category");
  const searchFromUrl = queryParams.get("search");
  // const isNew = queryParams.get('new') === 'true';
  // const isOnSale = queryParams.get('sale') === 'true';

  // State for filters and products
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState<string | undefined>(
    categoryFromUrl || undefined
  );

  const [allProducts, setAllProducts] = useState<Product[] | null>(null);
  // const [allProducts, setAllProducts] = useState<Product[] | null>(null)
  const { products, getProductsByCategory } = useProductContext();

  const [searchTerm, setSearchTerm] = useState(searchFromUrl || "");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewType, setViewType] = useState<"grid" | "list">("grid");
  const [sorting, setSorting] = useState<string>("featured");
  const [categoryOpen, setCategoryOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  // const [featuresOpen, setFeaturesOpen] = useState(true);

  //Cargar categorias
  useEffect(() => {
    async function fetchCategories() {
      setCategories(categorias);
    }
    fetchCategories();
  }, []);

  //Traer productos
  useEffect(() => {
    if (category != undefined) {
      const p = getProductsByCategory(category);
      setAllProducts(p);

      return;
    }

    setAllProducts(products);
  }, [category, getProductsByCategory, products]);

  // async function fetcProducts() {
  //   const pros = await getProducts();

  //   setAllProducts(pros);
  // }

  // Category options
  // const categories = [
  //   { value: 'televisions', label: 'Televisions' },
  //   { value: 'smartphones', label: 'Smartphones' },
  //   { value: 'computers', label: 'Computers' },
  //   { value: 'audio', label: 'Audio' },
  //   { value: 'storage', label: 'Storage' }
  // ];

  // Feature options
  // const features = React.useMemo(() => [
  //   { id: 'new', label: 'New Arrivals', checked: isNew },
  //   { id: 'sale', label: 'On Sale', checked: isOnSale },
  //   { id: 'featured', label: 'Featured Products', checked: false }
  // ], [isNew, isOnSale]);

  // Sync state with URL when URL changes
  // useEffect(() => {
  //   const newCategory = queryParams.get('category') || undefined;
  //   const newSearch = queryParams.get('search') || '';
  //   const newIsNew = queryParams.get('new') === 'true';
  //   const newIsOnSale = queryParams.get('sale') === 'true';

  //   setCategory(newCategory);
  //   setSearchTerm(newSearch);

  //   // Update features based on URL
  //   features[0].checked = newIsNew;
  //   features[1].checked = newIsOnSale;

  // }, [location.search, features, queryParams]);

  // Apply filters and sort products
  useEffect(() => {
    let filtered = [...(allProducts || [])];

    // Apply category filter
    if (category) {
      // filtered = filtered.filter(p => p.cate_id === category);
    }

    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.produ_nombre.toLowerCase().includes(searchLower) ||
          p.produ_descripcion.toLowerCase().includes(searchLower)
        // p..toLowerCase().includes(searchLower)
      );
    }

    // Apply price range filter
    filtered = filtered.filter(
      (p) =>
        parseFloat(p.produ_precio) >= priceRange[0] &&
        parseFloat(p.produ_precio) <= priceRange[1]
    );

    // Apply feature filters
    // if (features[0].checked) { // New Arrivals
    //   filtered = filtered.filter(p => p.isNew);
    // }

    // if (features[1].checked) { // On Sale
    //   filtered = filtered.filter(p => p.isOnSale);
    // }

    // if (features[2].checked) { // Featured
    //   filtered = filtered.filter(p => p.isFeatured);
    // }

    // Apply sorting
    switch (sorting) {
      case "price-asc":
        filtered.sort(
          (a, b) => parseFloat(a.produ_precio) - parseFloat(b.produ_precio)
        );
        break;
      case "price-desc":
        filtered.sort(
          (a, b) => parseFloat(b.produ_precio) - parseFloat(a.produ_precio)
        );
        break;
      case "name-asc":
        filtered.sort((a, b) => a.produ_nombre.localeCompare(b.produ_nombre));
        break;
      case "name-desc":
        filtered.sort((a, b) => b.produ_nombre.localeCompare(a.produ_nombre));
        break;
      // case 'rating':
      //   filtered.sort((a, b) => b.rating - a.rating);
      //   break;
      // case 'newest':
      //   filtered = filtered.filter(p => p.isNew).concat(filtered.filter(p => !p.isNew));
      //   break;
      case "featured":
      default:
      // filtered = filtered.filter(p => p.isFeatured).concat(filtered.filter(p => !p.isFeatured));
    }

    setFilteredProducts(filtered);
  }, [category, searchTerm, priceRange, sorting, allProducts]);

  // Update URL with filters
  const updateFiltersInUrl = () => {
    const params = new URLSearchParams();

    if (category) {
      params.set("category", category);
    }

    if (searchTerm) {
      params.set("search", searchTerm);
    }

    // if (features[0].checked) {
    //   params.set('new', 'true');
    // }

    // if (features[1].checked) {
    //   params.set('sale', 'true');
    // }

    navigate({ pathname: "/products", search: params.toString() });
  };

  // Handle search form submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateFiltersInUrl();
  };

  // Handle category change
  const handleCategoryChange = (value: string | undefined) => {
    setCategory(value);
    setTimeout(() => updateFiltersInUrl(), 0);
  };

  // Handle feature toggle
  // const handleFeatureToggle = (id: string) => {
  //   const featureIndex = features.findIndex(f => f.id === id);
  //   if (featureIndex !== -1) {
  //     features[featureIndex].checked = !features[featureIndex].checked;
  //     setTimeout(() => updateFiltersInUrl(), 0);
  //   }
  // };

  // Get number of active filters
  const getActiveFilterCount = () => {
    let count = 0;
    if (category) count++;
    if (searchTerm) count++;
    // features.forEach(f => {
    //   if (f.checked) count++;
    // });
    if (priceRange[0] > 0 || priceRange[1] < 2000) count++;
    return count;
  };

  // Clear all filters
  const clearAllFilters = () => {
    setCategory(undefined);
    setSearchTerm("");
    setPriceRange([0, 2000]);
    // features.forEach(f => f.checked = false);
    navigate("/products");
  };

  // Handle price range change
  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setPriceRange([value, priceRange[1]]);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setPriceRange([priceRange[0], value]);
  };

  // Generate page title based on filters
  const getPageTitle = () => {
    if (category) {
      const categoryLabel = categories.find(
        (c) => c.cate_nombre === category
      )?.cate_nombre;
      return `${categoryLabel || "Products"}`;
    }

    if (searchTerm) {
      return `Search results for "${searchTerm}"`;
    }

    // if (features[0].checked) {
    //   return "New Arrivals";
    // }

    // if (features[1].checked) {
    //   return "Products on Sale";
    // }

    return "All Products";
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white py-8 border-b">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            {getPageTitle()}
          </h1>
          <p className="text-gray-600 mt-2">
            Discubre nuestra alta calidad en productos de tecnología
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar (Desktop) */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-gray-900">Filters</h2>
                {getActiveFilterCount() > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Categories */}
              <div className="mb-6 border-b pb-6">
                <div
                  className="flex justify-between items-center mb-3 cursor-pointer"
                  onClick={() => setCategoryOpen(!categoryOpen)}
                >
                  <h3 className="font-medium text-gray-900">Categories</h3>
                  {categoryOpen ? (
                    <ChevronUp size={18} />
                  ) : (
                    <ChevronDown size={18} />
                  )}
                </div>

                {categoryOpen && (
                  <div className="space-y-2">
                    <div
                      className={`flex items-center py-1 px-2 rounded cursor-pointer ${
                        !category
                          ? "bg-blue-50 text-blue-600"
                          : "hover:bg-gray-100"
                      }`}
                      onClick={() => handleCategoryChange(undefined)}
                    >
                      <span>All Products</span>
                    </div>

                    {categories.map((cat) => (
                      <div
                        key={cat.cate_id}
                        className={`flex items-center py-1 px-2 rounded cursor-pointer ${
                          category === cat.cate_nombre
                            ? "bg-blue-50 text-blue-600"
                            : "hover:bg-gray-100"
                        }`}
                        onClick={() => handleCategoryChange(cat.cate_nombre)}
                      >
                        <span>{cat.cate_nombre}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Price Range */}
              <div className="mb-6 border-b pb-6">
                <div
                  className="flex justify-between items-center mb-3 cursor-pointer"
                  onClick={() => setPriceOpen(!priceOpen)}
                >
                  <h3 className="font-medium text-gray-900">Price Range</h3>
                  {priceOpen ? (
                    <ChevronUp size={18} />
                  ) : (
                    <ChevronDown size={18} />
                  )}
                </div>

                {priceOpen && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-2/5">
                        <label className="block text-sm text-gray-600 mb-1">
                          Min ($)
                        </label>
                        <input
                          type="number"
                          value={priceRange[0]}
                          onChange={handleMinPriceChange}
                          className="w-full px-3 py-2 border rounded text-sm"
                          min="0"
                          max={priceRange[1]}
                        />
                      </div>
                      <div className="text-gray-400">-</div>
                      <div className="w-2/5">
                        <label className="block text-sm text-gray-600 mb-1">
                          Max ($)
                        </label>
                        <input
                          type="number"
                          value={priceRange[1]}
                          onChange={handleMaxPriceChange}
                          className="w-full px-3 py-2 border rounded text-sm"
                          min={priceRange[0]}
                          max="2000"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Features */}
              {/* <div className="mb-6">
                <div 
                  className="flex justify-between items-center mb-3 cursor-pointer"
                  onClick={() => setFeaturesOpen(!featuresOpen)}
                >
                  <h3 className="font-medium text-gray-900">Features</h3>
                  {featuresOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
                
                {featuresOpen && (
                  <div className="space-y-2">
                    {features.map((feature) => (
                      <div 
                        key={feature.id}
                        className="flex items-center"
                      >
                        <button 
                          className={`w-5 h-5 rounded border mr-2 flex items-center justify-center ${
                            feature.checked ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                          }`}
                          onClick={() => handleFeatureToggle(feature.id)}
                        >
                          {feature.checked && <Check className="w-3 h-3 text-white" />}
                        </button>
                        <span className="text-gray-700">{feature.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div> */}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-grow">
            {/* Toolbar */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-col md:flex-row md:items-center gap-4">
              {/* Search Form */}
              <div className="flex-grow">
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2"
                  >
                    <SearchIcon className="w-5 h-5 text-gray-500" />
                  </button>
                </form>
              </div>

              {/* Mobile Filter Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center justify-center w-full py-2 px-4 border rounded-lg"
                >
                  <Filter className="w-5 h-5 mr-2" />
                  Filters{" "}
                  {getActiveFilterCount() > 0 && `(${getActiveFilterCount()})`}
                </button>
              </div>

              {/* Sorting & View Options */}
              {/* <div className="hidden md:flex items-center space-x-4">
                <div className="flex items-center">
                  <label className="text-sm text-gray-700 mr-2">Sort by:</label>
                  <select
                    value={sorting}
                    onChange={(e) => setSorting(e.target.value)}
                    className="border rounded-lg px-3 py-1 text-sm"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>

                <div className="flex border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewType("grid")}
                    className={`p-2 ${
                      viewType === "grid"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-white text-gray-600"
                    }`}
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewType("list")}
                    className={`p-2 ${
                      viewType === "list"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-white text-gray-600"
                    }`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div> */}
            </div>

            {/* Mobile Filters (expandable) */}
            {showFilters && (
              <div className="md:hidden bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-semibold text-gray-900">Filters</h2>
                  {getActiveFilterCount() > 0 && (
                    <button
                      onClick={clearAllFilters}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Categories */}
                <div className="mb-6 border-b pb-4">
                  <h3 className="font-medium text-gray-900 mb-2">Categories</h3>
                  <div className="space-y-2">
                    <div
                      className={`flex items-center py-1 rounded ${
                        !category ? "text-blue-600 font-medium" : ""
                      }`}
                      onClick={() => handleCategoryChange(undefined)}
                    >
                      <span>All Products</span>
                    </div>

                    {categories.map((cat) => (
                      <div
                        key={cat.cate_nombre}
                        className={`flex items-center py-1 rounded ${
                          category === cat.cate_nombre
                            ? "text-blue-600 font-medium"
                            : ""
                        }`}
                        onClick={() => handleCategoryChange(cat.cate_nombre)}
                      >
                        <span>{cat.cate_nombre}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                {/* <div className="mb-4">
                  <h3 className="font-medium text-gray-900 mb-2">Features</h3>
                  <div className="space-y-2">
                    {features.map((feature) => (
                      <div 
                        key={feature.id}
                        className="flex items-center"
                      >
                        <button 
                          className={`w-5 h-5 rounded border mr-2 flex items-center justify-center ${
                            feature.checked ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                          }`}
                          onClick={() => handleFeatureToggle(feature.id)}
                        >
                          {feature.checked && <Check className="w-3 h-3 text-white" />}
                        </button>
                        <span className="text-gray-700">{feature.label}</span>
                      </div>
                    ))}
                  </div>
                </div> */}

                {/* Mobile Sort Options */}
                <div className="mb-4">
                  <h3 className="font-medium text-gray-900 mb-2">Sort by</h3>
                  <select
                    value={sorting}
                    onChange={(e) => setSorting(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>

                {/* Mobile View Options */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">View</h3>
                  <div className="flex border rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewType("grid")}
                      className={`flex-1 py-2 ${
                        viewType === "grid"
                          ? "bg-blue-50 text-blue-600"
                          : "bg-white text-gray-600"
                      }`}
                    >
                      <Grid className="w-5 h-5 mx-auto" />
                    </button>
                    <button
                      onClick={() => setViewType("list")}
                      className={`flex-1 py-2 ${
                        viewType === "list"
                          ? "bg-blue-50 text-blue-600"
                          : "bg-white text-gray-600"
                      }`}
                    >
                      <List className="w-5 h-5 mx-auto" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Results Summary */}
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </p>
            </div>

            {/* Product Grid */}
            <ProductGrid products={filteredProducts} layout={viewType} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
