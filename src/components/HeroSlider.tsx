import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useHomePageContext } from "../context/HomePageContext";
import { Banner } from "../data/products";
// import { useEmpresa } from "../context/EmpresaContext";

// interface Slide {
//   id: number;
//   title: string;
//   subtitle: string;
//   cta: string;
//   ctaLink: string;
//   secondaryCta?: string;
//   secondaryCtaLink?: string;
//   image: string;
// }

// const slides: Slide[] = [
//   {
//     id: 1,
//     title: "Experience the Future of Technology",
//     subtitle:
//       "Discover our latest QLED TVs with stunning 4K resolution and vibrant colors",
//     cta: "Shop TVs",
//     ctaLink: "/products?category=televisions",
//     secondaryCta: "Learn More",
//     secondaryCtaLink: "/about",
//     image:
//       "https://images.pexels.com/photos/1444416/pexels-photo-1444416.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//   },
//   {
//     id: 2,
//     title: "Ultra Performance. Ultra Portability.",
//     subtitle:
//       "The new SuperTech UltraBook Pro combines power and all-day battery life",
//     cta: "Shop Laptops",
//     ctaLink: "/products?category=computers&subcategory=laptops",
//     secondaryCta: "See Features",
//     secondaryCtaLink: "/products/2",
//     image:
//       "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//   },
//   {
//     id: 3,
//     title: "Redefining Mobile Innovation",
//     subtitle: "SuperTech Pro Smartphone with revolutionary camera technology",
//     cta: "Shop Phones",
//     ctaLink: "/products?category=smartphones",
//     secondaryCta: "Compare Models",
//     secondaryCtaLink: "/products/3",
//     image:
//       "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//   },
// ];

const HeroSlider: React.FC = () => {
  const [slides, setSlides] = useState<Banner[]>();
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const length = slides?.length ?? 0;

  const { banners } = useHomePageContext();

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  const goToSlide = (index: number) => {
    setCurrent(index);
  };

  useEffect(() => {
    setSlides(banners);
  }, [banners]);

  // Autoplay functionality
  useEffect(() => {
    let slideInterval: number;

    if (autoplay) {
      slideInterval = window.setInterval(() => {
        nextSlide();
      }, 6000);
    }

    return () => {
      if (slideInterval) {
        clearInterval(slideInterval);
      }
    };
  }, [current, autoplay]);

  // Pause autoplay on hover
  const handleMouseEnter = () => setAutoplay(false);
  const handleMouseLeave = () => setAutoplay(true);

  if (!slides || slides.length === 0) {
    return <div></div>;
  }

  return (
    <div
      className="relative h-[50vh] md:h-[75vh] overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-black/40 z-10"
            // style={{
            //   backgroundImage:
            //     "linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.1) 100%)",
            // }}
          ></div>
          <img
            src={slides[current]?.imse_ref}
            alt={slides[current]?.imse_seccion}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-2xl text-white"
              >
                {/* <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                  {slides[current].title}
                </h1> */}
                {/* <p className="text-lg md:text-xl mb-8 opacity-90">
                  {slides[current].subtitle}
                </p> */}
                <div className="flex flex-wrap gap-4">
                  {/* <Link
                    to={slides[current].imse_ref}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    {slides[current].cta}
                  </Link> */}
                  {/* {slides[current].secondaryCta && (
                    <Link
                      to={slides[current].secondaryCtaLink || "/"}
                      className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-colors font-medium"
                    >
                      {slides[current].secondaryCta}
                    </Link>
                  )} */}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
        onClick={prevSlide}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
        onClick={nextSlide}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === current ? "bg-white" : "bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
