import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const NAV_ITEMS = [
  { href: "#Home", label: "Home" },
  { href: "#About", label: "About" },
  { href: "#Portofolio", label: "Portofolio" },
  { href: "#Contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const { isLight, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (location.pathname !== "/") {
        setActiveSection("Portofolio");
        return;
      }

      const sections = NAV_ITEMS.map((item) => {
        const section = document.querySelector(item.href);
        if (section) {
          return {
            id: item.href.replace("#", ""),
            offset: section.offsetTop - 550,
            height: section.offsetHeight,
          };
        }
        return null;
      }).filter(Boolean);

      const currentPosition = window.scrollY;
      const active = sections.find(
        (section) =>
          currentPosition >= section.offset &&
          currentPosition < section.offset + section.height
      );

      if (active) {
        setActiveSection(active.id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate(`/${href}`);
      return;
    }
    const section = document.querySelector(href);
    if (section) {
      const top = section.offsetTop - 100;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-colors duration-300 border-b ${
        isOpen
          ? "bg-[#090A0F] border-white/10"
          : scrolled
          ? "bg-[#090A0F]/85 backdrop-blur-md border-white/10"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between h-16">
          <div className="min-w-0 flex-shrink-0">
            <a
              href="/#Home"
              onClick={(e) => scrollToSection(e, "#Home")}
              className="font-display text-[15px] sm:text-lg lg:text-xl font-bold tracking-tight text-[#F4F4F6] hover:text-[#F59E0B] transition-colors whitespace-nowrap"
            >
              Rusdi Fadli Nuryuda<span className="text-[#F59E0B]">.</span>
            </a>
          </div>

          <div className="hidden md:flex items-center">
            <div className="md:ml-4 lg:ml-8 flex items-center space-x-5 lg:space-x-8">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.label}
                    href={`/${item.href}`}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="group relative px-1 py-2 text-sm font-medium"
                  >
                    <span
                      className={`relative z-10 transition-colors duration-200 ${
                        active
                          ? "text-[#F59E0B]"
                          : "text-[#B4B9C7] group-hover:text-[#F4F4F6]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#F59E0B] transform origin-left transition-transform duration-300 ${
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
              aria-pressed={isLight}
              title={isLight ? "Switch to dark mode" : "Switch to light mode"}
              className="ml-4 lg:ml-6 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#11131B] border border-white/15 hover:border-[#F59E0B] text-xs font-mono font-medium text-[#F4F4F6] transition-colors cursor-pointer"
            >
              {isLight ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
              aria-pressed={isLight}
              className="w-9 h-9 rounded-full bg-[#11131B] border border-white/15 hover:border-[#F59E0B] inline-flex items-center justify-center text-[#F4F4F6] transition-colors cursor-pointer"
            >
              {isLight ? (
                <Moon className="w-4 h-4 text-[#F59E0B]" />
              ) : (
                <Sun className="w-4 h-4 text-[#F59E0B]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="p-2 text-[#B4B9C7] hover:text-[#F4F4F6] transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#090A0F] border-t border-b border-white/10">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={`/${item.href}`}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`block px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                    active
                      ? "bg-[#11131B] text-[#F59E0B]"
                      : "text-[#B4B9C7] hover:text-[#F4F4F6] hover:bg-[#11131B]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
