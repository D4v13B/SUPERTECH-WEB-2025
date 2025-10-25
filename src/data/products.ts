export interface HomePageInfo {
  banners: Banner[];
  cate_madre: CateMadre[];
  productos: HomePageInfoProducto[];
  brands: Brand[];
}

export interface Banner {
  imse_id: number;
  imse_ref: string;
  imse_seccion: string;
}

export interface Brand {
  brand_id: number;
  brand_nombre: string;
  brand_img: null;
}

export interface CateMadre {
  cama_id: number;
  cama_nombre: string;
}

export interface HomePageInfoProducto {
  title: string;
  productos: Product[];
}

export interface Product {
  produ_id: number;
  produ_nombre: string;
  produ_descripcion: string;
  produ_precio: string;
  produ_precio_mayor: string;
  produ_precio_descuento: string;
  produ_codigo: string;
  cate_id: number;
  brand_id: number;
  produ_estado: ProduEstado;
  cate_nombre: CateNombre;
  cama_id: number;
  cate_banner: null;
  stock_total: string;
  produ_imagen: string;
  total_stock: string;
}

export enum CateNombre {
  Laptops = "Laptops",
}

export enum ProduEstado {
  ComoNuevo = "COMO NUEVO",
  Nuevo = "NUEVO",
  Reacondicionado = "REACONDICIONADO",
  Usado = "USADO",
}

export interface Category {
  cate_id: number;
  cate_nombre: string;
  cama_id: number;
  cate_banner: null;
}

// export const products: Product[] = [
//   {
//     id: 1,
//     name: "SuperTech 4K QLED TV",
//     category: "televisions",
//     price: 799.99,
//     originalPrice: 999.99,
//     image:
//       "https://images.pexels.com/photos/1444416/pexels-photo-1444416.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     images: [
//       "https://images.pexels.com/photos/1444416/pexels-photo-1444416.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/6976103/pexels-photo-6976103.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/5552789/pexels-photo-5552789.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     ],
//     isOnSale: true,
//     isFeatured: true,
//     rating: 4.7,
//     reviewCount: 128,
//     description:
//       "Experience breathtaking visuals with our 55-inch 4K QLED TV. Featuring Quantum Dot technology for vibrant colors and deep blacks, this TV delivers an immersive viewing experience for movies, shows, and games.",
//     features: [
//       "Quantum Dot Technology",
//       "4K Ultra HD Resolution (3840 x 2160)",
//       "Smart TV with Voice Control",
//       "120Hz Refresh Rate",
//       "Dolby Vision and HDR10+ Support",
//     ],
//     specs: {
//       "Screen Size": "55 inches",
//       Resolution: "4K Ultra HD (3840 x 2160)",
//       "Panel Type": "QLED",
//       "Refresh Rate": "120Hz",
//       HDR: "Dolby Vision, HDR10+",
//       "Smart Platform": "SuperTech OS",
//       "Voice Control": "Yes",
//       "HDMI Ports": 4,
//       "USB Ports": 2,
//       Weight: "35.2 lbs",
//     },
//     stock: 45,
//   },
//   {
//     id: 2,
//     name: "SuperTech UltraBook Pro",
//     category: "computers",
//     subcategory: "laptops",
//     price: 1299.99,
//     image:
//       "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     images: [
//       "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     ],
//     isNew: true,
//     isFeatured: true,
//     rating: 4.9,
//     reviewCount: 75,
//     description:
//       "The SuperTech UltraBook Pro combines power and portability in a sleek design. With the latest processor, ample storage, and all-day battery life, it's perfect for professionals and creatives on the go.",
//     features: [
//       "Latest 13th Gen Intel Core i7 Processor",
//       "16GB DDR5 RAM",
//       "1TB NVMe SSD",
//       "14-inch 2.8K OLED Display",
//       "All-day Battery Life (Up to 18 hours)",
//       "Backlit Keyboard",
//       "Fingerprint Scanner",
//     ],
//     specs: {
//       Processor: "Intel Core i7-1360P",
//       RAM: "16GB DDR5",
//       Storage: "1TB NVMe SSD",
//       Display: "14-inch 2.8K (2880 x 1800) OLED",
//       Graphics: "Intel Iris Xe Graphics",
//       Battery: "70Wh (Up to 18 hours)",
//       "Operating System": "Windows 11 Pro",
//       Weight: "2.8 lbs",
//       Thickness: "0.58 inches",
//     },
//     stock: 23,
//   },
//   {
//     id: 3,
//     name: "SuperTech Pro Smartphone",
//     category: "smartphones",
//     price: 899.99,
//     originalPrice: 999.99,
//     image:
//       "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     images: [
//       "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     ],
//     isNew: true,
//     isFeatured: true,
//     isOnSale: true,
//     rating: 4.8,
//     reviewCount: 203,
//     description:
//       "The SuperTech Pro Smartphone redefines mobile innovation with cutting-edge features and sleek design. Featuring a stunning display, powerful camera system, and all-day battery life, it's designed for those who demand the best.",
//     features: [
//       "6.7-inch Dynamic AMOLED 2X Display",
//       "Triple Camera System with 108MP Main Sensor",
//       "5G Connectivity",
//       "IP68 Water and Dust Resistance",
//       "8GB RAM + 256GB Storage",
//       "All-day Battery with Fast Charging",
//     ],
//     specs: {
//       Display: "6.7-inch Dynamic AMOLED 2X",
//       Resolution: "3200 x 1440 pixels",
//       Processor: "Snapdragon 8 Gen 2",
//       RAM: "8GB",
//       Storage: "256GB",
//       "Main Camera": "108MP + 12MP + 10MP",
//       "Front Camera": "40MP",
//       Battery: "4800mAh",
//       OS: "Android 14",
//       Weight: "196g",
//     },
//     stock: 78,
//   },
//   {
//     id: 4,
//     name: "SuperTech Wireless Headphones",
//     category: "audio",
//     price: 249.99,
//     image:
//       "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     images: [
//       "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     ],
//     rating: 4.6,
//     reviewCount: 157,
//     description:
//       "Immerse yourself in superior sound with our SuperTech Wireless Headphones. Featuring active noise cancellation, premium audio quality, and comfortable design, these headphones are perfect for music enthusiasts and professionals alike.",
//     features: [
//       "Active Noise Cancellation",
//       "Hi-Fi Audio Quality",
//       "40 Hours Battery Life",
//       "Quick Charge (5 min charge = 3 hours playback)",
//       "Comfortable Over-Ear Design",
//       "Bluetooth 5.2 Connectivity",
//       "Built-in Microphones for Clear Calls",
//     ],
//     specs: {
//       "Driver Size": "40mm",
//       "Frequency Response": "20Hz - 40kHz",
//       "Bluetooth Version": "5.2",
//       "Battery Life": "40 hours (ANC on)",
//       "Charging Time": "2 hours",
//       "Noise Cancellation": "Active (up to 35dB)",
//       Weight: "250g",
//       Colors: "Black, Silver, Blue",
//     },
//     stock: 92,
//   },
//   {
//     id: 5,
//     name: "SuperTech Gaming Monitor",
//     category: "computers",
//     subcategory: "monitors",
//     price: 399.99,
//     originalPrice: 499.99,
//     image:
//       "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     images: [
//       "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/8437868/pexels-photo-8437868.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     ],
//     isOnSale: true,
//     rating: 4.7,
//     reviewCount: 89,
//     description:
//       "Elevate your gaming experience with the SuperTech Gaming Monitor. With a high refresh rate, fast response time, and stunning color accuracy, this monitor delivers smooth gameplay and immersive visuals for competitive and casual gamers alike.",
//     features: [
//       "27-inch QHD Display",
//       "165Hz Refresh Rate",
//       "1ms Response Time",
//       "AMD FreeSync Premium & G-SYNC Compatible",
//       "HDR10 Support",
//       "99% sRGB Color Accuracy",
//       "Ergonomic Stand with Height, Tilt, and Swivel Adjustments",
//     ],
//     specs: {
//       "Screen Size": "27 inches",
//       Resolution: "2560 x 1440 (QHD)",
//       "Panel Type": "IPS",
//       "Refresh Rate": "165Hz",
//       "Response Time": "1ms (GtG)",
//       "Adaptive Sync": "AMD FreeSync Premium, G-SYNC Compatible",
//       Brightness: "350 nits",
//       Inputs: "2x HDMI 2.0, 1x DisplayPort 1.4",
//       "USB Ports": "2x USB 3.0",
//       "VESA Mount": "100 x 100mm",
//     },
//     stock: 37,
//   },
//   {
//     id: 6,
//     name: "SuperTech Smart Soundbar",
//     category: "audio",
//     price: 179.99,
//     image:
//       "https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     images: [
//       "https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/668295/pexels-photo-668295.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/2651794/pexels-photo-2651794.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     ],
//     isFeatured: true,
//     rating: 4.5,
//     reviewCount: 64,
//     description:
//       "Transform your home entertainment with the SuperTech Smart Soundbar. Delivering rich, room-filling sound and seamless connectivity, this soundbar enhances your TV audio experience with deep bass and crystal-clear dialogue.",
//     features: [
//       "2.1 Channel Audio with Wireless Subwoofer",
//       "300W Total Power",
//       "Dolby Atmos & DTS:X Support",
//       "Bluetooth & Wi-Fi Connectivity",
//       "Voice Assistant Compatible",
//       "4K HDR Passthrough",
//       "Wall-mountable Design",
//     ],
//     specs: {
//       Channels: "2.1",
//       "Total Power": "300W",
//       Subwoofer: "Wireless, 8-inch",
//       Connections: "HDMI eARC, Optical, Bluetooth 5.0, Wi-Fi",
//       "Audio Formats": "Dolby Atmos, DTS:X",
//       "Voice Control": "Google Assistant, Amazon Alexa",
//       Dimensions: '36.6" x 2.3" x 3.9"',
//       "Subwoofer Dimensions": '8.7" x 15.7" x 12.2"',
//     },
//     stock: 51,
//   },
//   {
//     id: 7,
//     name: "SuperTech Compact Smartphone",
//     category: "smartphones",
//     price: 649.99,
//     image:
//       "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     images: [
//       "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/248528/pexels-photo-248528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     ],
//     isNew: true,
//     rating: 4.6,
//     reviewCount: 82,
//     description:
//       "The SuperTech Compact Smartphone offers flagship performance in a pocket-friendly size. Perfect for one-handed use, it doesn't compromise on camera quality, battery life, or processing power.",
//     features: [
//       "5.8-inch AMOLED Display",
//       "Dual Camera System",
//       "5G Connectivity",
//       "All-day Battery Life",
//       "IP68 Water and Dust Resistance",
//       "6GB RAM + 128GB Storage",
//     ],
//     specs: {
//       Display: "5.8-inch AMOLED",
//       Resolution: "2400 x 1080 pixels",
//       Processor: "Snapdragon 7 Gen 1",
//       RAM: "6GB",
//       Storage: "128GB",
//       "Main Camera": "50MP + 12MP",
//       "Front Camera": "16MP",
//       Battery: "4500mAh",
//       OS: "Android 14",
//       Dimensions: '5.7" x 2.8" x 0.3"',
//       Weight: "168g",
//     },
//     stock: 64,
//   },
//   {
//     id: 8,
//     name: "SuperTech 4K Smart TV",
//     category: "televisions",
//     price: 499.99,
//     image:
//       "https://images.pexels.com/photos/6976101/pexels-photo-6976101.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     images: [
//       "https://images.pexels.com/photos/6976101/pexels-photo-6976101.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/5552792/pexels-photo-5552792.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//       "https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     ],
//     rating: 4.5,
//     reviewCount: 109,
//     description:
//       "Enjoy 4K entertainment at an affordable price with the SuperTech 4K Smart TV. Featuring a vibrant display, smart functionality, and streamlined design, this TV delivers excellent value for everyday viewing.",
//     features: [
//       "43-inch 4K UHD Display",
//       "HDR10 Support",
//       "Built-in Wi-Fi & Streaming Apps",
//       "Voice Remote Control",
//       "3 HDMI Ports",
//       "Game Mode with Low Latency",
//     ],
//     specs: {
//       "Screen Size": "43 inches",
//       Resolution: "3840 x 2160 (4K UHD)",
//       HDR: "HDR10",
//       "Refresh Rate": "60Hz",
//       "Smart Platform": "SuperTech OS",
//       Audio: "20W (2x10W) Speakers",
//       Connectivity: "Wi-Fi, Bluetooth 5.0",
//       Ports: "3x HDMI, 2x USB, Ethernet",
//       Weight: "18.7 lbs",
//     },
//     stock: 89,
//   },
// ];

export const getProductById = (
  id: number,
  products: Product[]
): Product | undefined => {
  return products.find((product) => product.produ_id === id);
};

export const getRelatedProducts = (
  product: Product,
  count: number = 4,
  products: Product[]
): Product[] => {
  return products
    .filter(
      (p) =>
        p.cate_nombre === product.cate_nombre && p.produ_id !== product.produ_id
    )
    .slice(0, count);
};

// export const getFeaturedProducts = (count: number = 4): Product[] => {
//   return products.filter((product) => product.isFeatured).slice(0, count);
// };

// export const getNewArrivals = (count: number = 4): Product[] => {
//   return products.filter((product) => product.isNew).slice(0, count);
// };

// export const getOnSaleProducts = (count: number = 4): Product[] => {
//   return products.filter((product) => product.isOnSale).slice(0, count);
// };

// export const getProductsByCategory = (
//   category: string,
//   count?: number
// ): Product[] => {
//   const filteredProducts = products.filter(
//     (product) => product.category.toLowerCase() === category.toLowerCase()
//   );

//   return count ? filteredProducts.slice(0, count) : filteredProducts;
// };
