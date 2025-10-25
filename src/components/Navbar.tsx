import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  X,
  ChevronDown,
  Monitor,
  Smartphone,
  Cpu,
  HardDrive,
  Headphones,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEmpresa } from "../context/EmpresaContext";

const NavItem: React.FC<{
  to: string;
  label: string;
  hasSubmenu?: boolean;
  onClick?: () => void;
  isActive?: boolean;
}> = ({ to, label, hasSubmenu = false, onClick, isActive = false }) => {
  return (
    <Link
      to={to}
      className={`relative flex items-center px-4 py-2 font-medium transition-colors duration-300
      ${
        isActive
          ? "text-blue-600 dark:text-blue-400"
          : "text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
      }`}
      onClick={onClick}
    >
      {label}
      {hasSubmenu && <ChevronDown className="ml-1 h-4 w-4" />}
    </Link>
  );
};

const CategorySubmenu: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const categories = [
    {
      icon: <Monitor className="w-5 h-5 mr-2" />,
      name: "Televisions",
      count: 24,
    },
    {
      icon: <Smartphone className="w-5 h-5 mr-2" />,
      name: "Smartphones",
      count: 38,
    },
    { icon: <Cpu className="w-5 h-5 mr-2" />, name: "Computers", count: 42 },
    {
      icon: <HardDrive className="w-5 h-5 mr-2" />,
      name: "Storage",
      count: 16,
    },
    { icon: <Headphones className="w-5 h-5 mr-2" />, name: "Audio", count: 29 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-lg py-4 z-30"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-800">
              Product Categories
            </h3>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <li key={index}>
                  <Link
                    to={`/products?category=${category.name.toLowerCase()}`}
                    className="flex items-center py-2 text-gray-700 hover:text-blue-600 transition-colors"
                    onClick={onClose}
                  >
                    {category.icon}
                    <span>{category.name}</span>
                    <span className="ml-auto text-sm text-gray-500">
                      ({category.count})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-800">
              Productos destacados
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((num) => (
                <Link
                  key={num}
                  to={`/products/${num}`}
                  onClick={onClose}
                  className="block group"
                >
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2">
                    <img
                      src={`https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1`}
                      alt="Featured product"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                    SuperTech Pro {num}
                  </p>
                </Link>
              ))}
            </div>
          </div>
          <div className="bg-blue-50 rounded-lg p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-blue-800 mb-2">
                Nuevas Adquisiciones
              </h3>
              <p className="text-blue-700 mb-4">
                Descubre nuestras nuevas adquisiciones
              </p>
            </div>
            <Link
              to="/products?new=true"
              onClick={onClose}
              className="inline-block bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center"
            >
              Shop Nuevas Adquisiciones
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const MobileMenu: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const location = useLocation();
  const [expandedCategory, setExpandedCategory] = useState<boolean>(false);

  const toggleCategory = () => {
    setExpandedCategory(!expandedCategory);
  };

  const categories = [
    { icon: <Monitor className="w-5 h-5 mr-2" />, name: "Televisions" },
    { icon: <Smartphone className="w-5 h-5 mr-2" />, name: "Smartphones" },
    { icon: <Cpu className="w-5 h-5 mr-2" />, name: "Computers" },
    { icon: <HardDrive className="w-5 h-5 mr-2" />, name: "Storage" },
    { icon: <Headphones className="w-5 h-5 mr-2" />, name: "Audio" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed inset-0 z-50 bg-white"
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
              <Link
                to="/"
                onClick={onClose}
                className="font-bold text-xl text-blue-600"
              >
                SuperTech
              </Link>
              <button onClick={onClose} className="p-2">
                <X className="h-6 w-6 text-gray-600" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <nav className="space-y-1">
                <Link
                  to="/"
                  className={`block py-3 ${
                    location.pathname === "/"
                      ? "text-blue-600"
                      : "text-gray-700"
                  }`}
                  onClick={onClose}
                >
                  Home
                </Link>
                <div>
                  <button
                    onClick={toggleCategory}
                    className="flex items-center justify-between w-full py-3 text-left text-gray-700"
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        expandedCategory ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {expandedCategory && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pl-4 overflow-hidden"
                      >
                        <ul className="py-2 space-y-1">
                          {categories.map((category, index) => (
                            <li key={index}>
                              <Link
                                to={`/products?category=${category.name.toLowerCase()}`}
                                className="flex items-center py-2 text-gray-600 hover:text-blue-600"
                                onClick={onClose}
                              >
                                {category.icon}
                                <span>{category.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <Link
                  to="/about"
                  className={`block py-3 ${
                    location.pathname === "/about"
                      ? "text-blue-600"
                      : "text-gray-700"
                  }`}
                  onClick={onClose}
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className={`block py-3 ${
                    location.pathname === "/contact"
                      ? "text-blue-600"
                      : "text-gray-700"
                  }`}
                  onClick={onClose}
                >
                  Contact
                </Link>
              </nav>
            </div>
            {/* <div className="p-4 border-t">
              <form className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full py-2 pl-10 pr-4 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
              </form>
            </div> */}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSubmenu, setShowSubmenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const { infoEmpresa } = useEmpresa();

  // const toggleMenu = () => {
  //   setIsMenuOpen(!isMenuOpen);
  // };

  const toggleSubmenu = () => {
    setShowSubmenu(!showSubmenu);
  };

  const closeSubmenu = () => {
    setShowSubmenu(false);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener("scroll", handleScroll);
    return () => {
      document.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  useEffect(() => {
    closeSubmenu();
  }, [location]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 bg-[#011C57]`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            {infoEmpresa?.empresa.empr_foto && (
              <Link to="/" className="flex items-center">
                <img
                  src={`https://supertechpma.com/img/SUPERTECH-BRAND.webp`}
                  alt={infoEmpresa.empresa.empr_nombre}
                  className="h-10"
                />
              </Link>
            )}

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              <NavItem
                to="/"
                label="Inicio"
                isActive={location.pathname === "/"}
              />
              <div className="relative group">
                <NavItem
                  to="/products"
                  label="Productos"
                  hasSubmenu
                  onClick={toggleSubmenu}
                  isActive={
                    location.pathname.startsWith("/products") || showSubmenu
                  }
                />
                <AnimatePresence>
                  {showSubmenu && <CategorySubmenu onClose={closeSubmenu} />}
                </AnimatePresence>
              </div>
              <NavItem
                to="/about"
                label="Acerda de"
                isActive={location.pathname === "/about"}
              />
              <NavItem
                to="/contact"
                label="Contacto"
                isActive={location.pathname === "/contact"}
              />
            </nav>

            {/* Search and Mobile Menu Button */}
            {/* <div className="flex items-center space-x-4">
              <div className="hidden md:flex relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="py-2 pl-10 pr-4 w-64 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
              </div>
              <button 
                onClick={toggleMenu}
                className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div> */}
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />

      {/* Submenu Overlay */}
      {showSubmenu && (
        <div
          className="fixed inset-0 bg-black/20 z-20"
          onClick={closeSubmenu}
        ></div>
      )}
    </>
  );
};

export default Navbar;
