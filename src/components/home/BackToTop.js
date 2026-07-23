"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

export default function BackToTop() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {showButton && (
        <button
            onClick={scrollToTop}
            className="cursor-pointer fixed bottom-8 right-8 z-50 w-16 h-16 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-full shadow-[0_15px_35px_rgba(126,34,206,0.45)] hover:scale-110 hover:shadow-[0_20px_45px_rgba(126,34,206,0.6)] transition-all duration-300 flex items-center justify-center"
            aria-label="Back to Top"
            >
          <FaArrowUp size={18} />
        </button>
      )}
    </>
  );
}