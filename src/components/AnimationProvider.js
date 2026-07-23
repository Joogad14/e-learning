"use client";

import { useEffect } from "react";
import AOS from "aos";

export default function AnimationProvider({ children }) {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      offset: 100,
    });
  }, []);

  return children;
}