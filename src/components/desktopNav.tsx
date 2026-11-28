import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import whiteLogo from "../assests/posi Logo white.png";
import blackLogo from "../assests/posi Logo black.png";
import { useTheme } from "#/context/themeProvider";
import { ModeToggle } from "./themeModeToggle";

const navItems = [
  { name: "Work", id: "work" },
  { name: "About", id: "about" },
  { name: "Writing", id: "writing" },
  { name: "Contact", id: "contact" },
];

export const DesktopNavigation = () => {
  const { resolvedTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("work");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const marker = window.innerHeight * 0.35;
      let active = navItems[0].id;

      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= marker) {
          active = item.id;
        }
      }

      setActiveSection(active);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };
    const desktopQuery = window.matchMedia("(min-width: 768px)");

    window.addEventListener("keydown", closeOnEscape);
    desktopQuery.addEventListener("change", closeOnDesktop);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktopQuery.removeEventListener("change", closeOnDesktop);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <section className="relative w-full border-b border-foreground/10 bg-background/90 p-4 text-foreground backdrop-blur-sm transition-colors duration-300">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a href="#work" aria-label="Ayomiposi home" onClick={closeMenu}>
          <img
            src={resolvedTheme === "dark" ? whiteLogo : blackLogo}
            alt="Ayomiposi logo"
            className="h-5 w-30"
          />
        </a>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li className="relative" key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative block px-1 py-2 font-chillax-medium transition-colors hover:text-primary ${
                      isActive ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-active-border"
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                        transition={{ type: "spring", stiffness: 500, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-foreground/10 md:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-50 border-b border-foreground/10 bg-background/95 p-4 shadow-lg backdrop-blur-md md:hidden"
        >
          <ul className="mx-auto flex w-full max-w-7xl flex-col">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li className="relative" key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative block px-4 py-3 font-chillax-medium transition-colors hover:text-primary ${
                      isActive ? "text-primary" : "text-foreground"
                    }`}
                    onClick={closeMenu}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="mobile-nav-active-border"
                        aria-hidden="true"
                        className="absolute inset-y-2 left-0 w-0.5 bg-primary"
                        transition={{ type: "spring", stiffness: 500, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </section>
  );
};
