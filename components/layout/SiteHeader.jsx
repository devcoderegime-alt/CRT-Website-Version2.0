"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HEADER_CTA, NAV, SITE_LOGOS } from "@/lib/navigation";

const THEME_KEY = "crt";

/** Submenu popup: a title row with "View all", then an icon grid. */
function Submenu({ menu }) {
  return (
    <div className="dd" id={`site-${menu.id}`}>
      <div className="ddh">
        <b>{menu.title}</b>
        <a href={menu.viewAll}>View all →</a>
      </div>
      <div className="ddg">
        {menu.items.map((item, i) => (
          <a key={item.title} className="di" href={item.href} style={{ "--c": item.color, "--i": i }}>
            <span className="dic">{item.icon}</span>
            <span>
              <b>{item.title}</b>
              <small>{item.text}</small>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** The one header used on every page. Edit menus in lib/navigation.js. */
export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") || "dark");
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes.
  useEffect(() => setMenuOpen(false), [pathname]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* private mode: the theme still applies for this visit */
    }
    setTheme(next);
  };

  const isLight = theme === "light";

  return (
    <header id="site-hd" className={scrolled ? "site-header s" : "site-header"}>
      <div className="w nav">
        <a className="logo" href="/" aria-label="Code Regime home">
          <img className="lg-d" src={SITE_LOGOS.dark} alt="Code Regime Technologies" />
          <img className="lg-l" src={SITE_LOGOS.light} alt="" aria-hidden="true" />
        </a>

        <nav id="site-nv" aria-label="Main" className={menuOpen ? "open" : undefined}>
          <ul>
            {NAV.map((item) => {
              const active = !item.menu && pathname === item.href;
              return (
                <li key={item.label}>
                  <a href={item.href} className={active ? "on" : undefined}>
                    {item.menu ? `${item.label} ▾` : item.label}
                  </a>
                  {item.menu ? <Submenu menu={item.menu} /> : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="rt">
          <button
            className="tg"
            id="site-tg"
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
            aria-pressed={isLight}
          >
            {isLight ? "🌙" : "☀️"}
          </button>
          <a className="btn ob hd-cta" href={HEADER_CTA.href}>{HEADER_CTA.label}</a>
        </div>

        <button
          className="burger"
          id="site-bg"
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
