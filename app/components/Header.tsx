"use client";

import { useEffect, useState } from "react";

const sections = ["hero", "projects", "about", "contacts"];

const Header = () => {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        {
          threshold: 0.5, // section is considered active when 50% visible
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth" });
    setActive(id);
  };

  return (
    <header className="flex justify-center items-center w-full fixed top-6 z-10">
      <nav
        className={`flex gap-2 lg:gap-4 border border-white/10 rounded-full backdrop-blur-md transition
        ${active !== "hero" ? "bg-white/20" : "bg-white/10"}`}
      >
        <a
          href="#hero"
          onClick={handleClick("hero")}
          className={`nav-item ${
            active === "hero" ? "bg-white text-gray-800" : ""
          }`}
        >
          Home
        </a>

        <a
          href="#projects"
          onClick={handleClick("projects")}
          className={`nav-item ${
            active === "projects" ? "bg-white text-gray-800" : ""
          }`}
        >
          Projects
        </a>

        <a
          href="#about"
          onClick={handleClick("about")}
          className={`nav-item ${
            active === "about" ? "bg-white text-gray-800" : ""
          }`}
        >
          About
        </a>

        <a
          href="#contacts"
          onClick={handleClick("contacts")}
          className={`nav-item ${
            active === "contacts" ? "bg-white text-gray-800" : ""
          }`}
        >
          Contacts
        </a>
      </nav>
    </header>
  );
};

export default Header;
