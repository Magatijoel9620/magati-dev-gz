"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Work", href: "/#work", className: "hidden sm:inline-flex" },
  { label: "Projects", href: "/projects", className: "hidden lg:inline-flex" },
  { label: "Insights", href: "/posts", className: "hidden md:inline-flex" },
  { label: "Products", href: "/apps", className: "inline-flex" },
  { label: "Services", href: "/services", className: "hidden xl:inline-flex" },
  { label: "About", href: "/about", className: "hidden lg:inline-flex" },
  { label: "Contact", href: "/contact", className: "hidden md:inline-flex" },
];

const mobileLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Products", href: "/apps" },
  { label: "Insights", href: "/posts" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function isCurrentRoute(href: string, pathname: string) {
  const route = href.split("#")[0] || "/";
  return pathname === route || (route !== "/" && pathname.startsWith(`${route}/`));
}

export default function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let previousScrollY = Math.max(window.scrollY, 0);
    let previousDirection: "up" | "down" | null = null;
    let accumulatedDistance = 0;

    const handleScroll = () => {
      const currentScrollY = Math.max(window.scrollY, 0);
      const delta = currentScrollY - previousScrollY;
      previousScrollY = currentScrollY;

      if (currentScrollY <= 32) {
        previousDirection = null;
        accumulatedDistance = 0;
        setHeaderHidden(false);
        return;
      }

      // Ignore tiny movements so trackpads and touch scrolling do not flicker the header.
      if (Math.abs(delta) < 2) return;

      const direction = delta > 0 ? "down" : "up";
      accumulatedDistance = direction === previousDirection
        ? accumulatedDistance + Math.abs(delta)
        : Math.abs(delta);
      previousDirection = direction;

      const focusWithinHeader = headerRef.current?.contains(document.activeElement) ?? false;
      if (menuOpen || focusWithinHeader) {
        setHeaderHidden(false);
        return;
      }

      if (direction === "down" && currentScrollY > 120 && accumulatedDistance >= 14) {
        setHeaderHidden(true);
      } else if (direction === "up" && accumulatedDistance >= 8) {
        setHeaderHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      data-hidden={headerHidden && !menuOpen ? "true" : "false"}
      className="site-nav-header"
      onFocusCapture={() => setHeaderHidden(false)}
    >
      <div className="flex min-h-12 items-center justify-between gap-2 px-1 py-1 sm:gap-4 sm:px-2 lg:gap-8">
        <Link
          href="/"
          aria-label="HEMPON.DEV home"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 shrink-0 items-center gap-3"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden p-1">
            <Image src="/logo/logo_round.png" alt="" width={36} height={36} className="h-full w-full object-contain" />
          </span>
          <span className="block text-[clamp(15px,2vw,18px)] font-semibold tracking-[.08em] text-white">
            HEMPON<span className="accent">.DEV</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-center gap-2 lg:flex lg:gap-3">
          {links.map((link) => {
            const isActive = isCurrentRoute(link.href, pathname);
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`${link.className} ui-btn-text rounded-full px-2.5 py-2 text-[15px] font-medium uppercase tracking-[.08em] ${isActive ? "font-semibold text-[#d7ff65]" : "text-white/80"} sm:px-3`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <Link href="/contact" className="ui-btn-primary rounded-full bg-[#d7ff65] px-3.5 py-2.5 text-sm font-semibold text-[#08090a] sm:px-4">
            <span className="lg:hidden">Enquire ↗</span>
            <span className="hidden lg:inline">Start a project ↗</span>
          </Link>
          <button
            type="button"
            className="ui-btn-icon grid size-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" className="text-xl leading-none">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-site-navigation" aria-label="Mobile navigation" className="mt-2 rounded-3xl border border-white/12 bg-[#08090a]/75 p-3 shadow-2xl shadow-black/35 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#08090a]/60 lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {mobileLinks.map((link) => {
              const isActive = isCurrentRoute(link.href, pathname);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-4 py-3 text-sm transition hover:bg-white/10 hover:text-white focus-visible:bg-white/10 ${isActive ? "bg-white/10 font-semibold text-[#d7ff65]" : "text-white/80"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
