"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ScrollToTopArrow = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    heroRef.current = document.getElementsByClassName(
      "hero-section"
    )[0] as HTMLElement;

    if (!heroRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(!entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`
        fixed bottom-6 right-6 z-50 rounded-full p-3
        bg-white/90 text-gray-900 shadow-lg backdrop-blur-md
        transition-all duration-500 ease-out cursor-pointer hover:scale-1.9
        ${
          show
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-6 scale-75 "
        }
      `}
    >
      <ArrowUp size={20} />
    </button>
  );
};

export default ScrollToTopArrow;
