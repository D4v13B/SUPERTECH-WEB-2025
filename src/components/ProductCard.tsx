import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, layout = 'grid' }) => {
  const {
    produ_id,
    produ_nombre,
    produ_precio,
    produ_precio_descuento,
    produ_imagen,
  } = product;

  if (layout === 'list') {
    return (
      <div className="flex flex-col md:flex-row gap-6 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
        <Link to={`/products/${produ_id}`} className="md:w-1/3 h-64 overflow-hidden">
          <img
            src={produ_imagen} 
            alt={produ_nombre} 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </Link>
        
        <div className="flex flex-col p-4 md:w-2/3">
          <div className="flex flex-wrap justify-between mb-2">
            <div className="flex flex-wrap gap-2">
              {/* {isNew && (
                <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">New</span>
              )}
              {isOnSale && (
                <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded">Sale</span>
              )} */}
            </div>
            
            <div className="flex items-center">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                {/* <span className="text-sm font-medium ml-1">{rating}</span> */}
              </div>
              {/* <span className="text-xs text-gray-500 ml-1">({reviewCount})</span> */}
            </div>
          </div>
          
          <Link to={`/products/${produ_id}`} className="mb-2">
            <h3 className="text-lg font-medium text-gray-900 hover:text-blue-600 transition-colors">{produ_nombre}</h3>
          </Link>
          
          <div className="text-lg font-semibold mb-4">
            {produ_precio_descuento ? (
              <div className="flex items-center">
                <span className="text-green-600">${parseFloat(produ_precio).toFixed(2)}</span>
                <span className="text-gray-500 text-sm line-through ml-2">${parseFloat(produ_precio_descuento).toFixed(2)}</span>
                <span className="ml-2 text-green-600 text-sm font-medium">
                  {Math.round(((parseFloat(produ_precio_descuento) - parseFloat(produ_precio)) / parseFloat(produ_precio_descuento)) * 100)}% off
                </span>
              </div>
            ) : (
              <span>${parseFloat(produ_precio).toFixed(2)}</span>
            )}
          </div>
          
          <p className="text-gray-600 mb-4 line-clamp-2">{product.produ_descripcion}</p>
          
          <div className="mt-auto flex flex-wrap gap-2">
            <Link 
              to={`/products/${produ_id}`}
              className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              View Details
            </Link>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="relative">
        <Link to={`/products/${produ_id}`} className="block h-48 sm:h-64 overflow-hidden">
          <img 
            src={produ_imagen} 
            alt={produ_nombre} 
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {/* {isNew && (
            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">New</span>
          )}
          {isOnSale && (
            <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded">Sale</span>
          )} */}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <Link 
            to={`/products?category=${product.cate_nombre}`}
            className="text-xs text-gray-500 hover:text-blue-600 transition-colors uppercase tracking-wider"
          >
            {product.cate_nombre}
          </Link>
          
          <div className="flex items-center">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              {/* <span className="text-sm font-medium ml-1">{rating}</span> */}
            </div>
            {/* <span className="text-xs text-gray-500 ml-1">({reviewCount})</span> */}
          </div>
        </div>
        
        <Link to={`/products/${produ_id}`} className="block mb-2">
          <h3 className="text-base font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">{produ_nombre}</h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            {produ_precio_descuento ? (
              <div className="flex flex-col">
                <span className="text-green-600 font-semibold">${parseFloat(produ_precio).toFixed(2)}</span>
                <span className="text-gray-500 text-sm line-through">${parseFloat(produ_precio_descuento).toFixed(2)}</span>
              </div>
            ) : (
              <span className="font-semibold">${parseFloat(produ_precio).toFixed(2)}</span>
            )}
          </div>
          
          <button className="p-2 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-colors">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;