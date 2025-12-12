"use client";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    image: "/B1.jpg",
  },
  {
    id: 2,
    image: "/B2.jpg",
  },
  {
    id: 3,
    image: "/B3.jpg",
  },
  {
    id: 4,
    image: "/B4.jpg",
  },
];

const MainBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);
  
  const handleSlideChange = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  return (
    <div className="relative w-full h-full  min-h-[200px] sm:min-h-[300px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full"
        >
          <Image
            src={slides[currentSlide].image}
            alt="Bisame Banner"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </AnimatePresence>

      {/* Pagination indicators - kept at 4 */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center">
        {slides.map((_, index) => (
          <button
            key={`slide-${index}`}
            onClick={() => handleSlideChange(index)}
            className={`h-2 w-2 rounded-full mr-2 transition-all duration-300 ${
              currentSlide === index ? "bg-white w-4" : "bg-gray-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default MainBanner;
