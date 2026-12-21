"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/svg/Logo";
import { CTA_LABEL, NAV_LINKS } from "@/lib/constants";
import Button from "@/components/ui/Button";

type NavItem = (typeof NAV_LINKS)[number];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-fast ease-out ${open ? "rotate-180" : ""}`}
    >
      <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Desktop dropdown: link to the section page plus a disclosure button for its children. */
function DesktopDropdown({ item, pathname }: { item: Extract<NavItem, { children: unknown }>; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelId = `nav-${item.label.toLowerCase()}`;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = isActive(pathname, item.href);

  return (
    <div
      ref={wrapRef}
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <Link
        href={item.href}
        aria-current={pathname === item.href ? "page" : undefined}
        className={`pl-3 pr-1 min-h-[44px] inline-flex items-center text-caption font-medium transition-colors duration-fast ${
          active ? "text-brand-700" : "text-ink-soft hover:text-ink"
        }`}
      >
        {item.label}
      </Link>
      <button
        type="button"
        className="min-h-[44px] min-w-[28px] inline-flex items-center justify-center text-muted hover:text-ink rounded-sm"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${item.label} pages`}
        onClick={() => setOpen((v) => !v)}
      >
        <Chevron open={open} />
      </button>

      <div
        id={panelId}
        className={`absolute top-full left-0 pt-2 z-dropdown duration-fast ease-out ${
          open
            ? "opacity-100 translate-y-0 visible transition-[opacity,transform]"
            : "opacity-0 -translate-y-1 invisible transition-[opacity,transform,visibility]"
        }`}
      >
        <ul className="w-72 bg-surface border border-line rounded-lg shadow-elevated p-1.5">
          {item.children.map((child) => {
            const current = pathname === child.href;
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  aria-current={current ? "page" : undefined}
                  className={`flex items-center justify-between px-3 min-h-[44px] text-caption rounded-md transition-colors duration-fast ${
                    current ? "bg-brand-50 text-brand-800 font-semibold" : "text-ink-soft hover:bg-wash hover:text-ink active:bg-line/60"
                  }`}
                >
                  {child.label}
                  {current && <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  // Mobile panel: Escape closes and returns focus, Tab stays inside, body doesn't scroll behind.
  useEffect(() => {
    if (!mobileOpen) return;
    const nav = mobileNavRef.current;
    const focusable = nav?.querySelectorAll<HTMLElement>("a, button");
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key !== "Tab") return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      role="banner"
      className={`fixed inset-x-0 top-0 z-nav transition-[background-color,border-color] duration-base ease-out border-b ${
        scrolled || mobileOpen ? "bg-canvas border-line" : "bg-canvas/0 border-transparent"
      }`}
    >
      <nav className="container-wide flex items-center justify-between h-16" aria-label="Main">
        <Link
          href="/"
          className="flex items-center gap-2.5 min-h-[44px] -ml-1 pl-1 pr-2 rounded-md"
          aria-label="ERP Biz Apps, home"
        >
          <Logo size={30} />
          <span className="font-display font-extrabold text-[1.0625rem] tracking-[-0.01em] text-ink">
            ERP Biz Apps
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) =>
            "children" in link ? (
              <DesktopDropdown key={link.label} item={link} pathname={pathname} />
            ) : (
              <Link
                key={link.label}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`px-3 min-h-[44px] inline-flex items-center text-caption font-medium transition-colors duration-fast ${
                  isActive(pathname, link.href) ? "text-brand-700" : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <div className="hidden lg:block">
          <Button href="/contact" size="sm">
            {CTA_LABEL}
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="lg:hidden min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center text-ink rounded-md hover:bg-wash active:bg-line/60"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          <span className="relative block w-5 h-3" aria-hidden="true">
            <span
              className={`absolute left-0 right-0 h-[2px] bg-current transition-transform duration-base ease-out ${
                mobileOpen ? "top-[5px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 right-0 h-[2px] bg-current transition-transform duration-base ease-out ${
                mobileOpen ? "top-[5px] -rotate-45" : "top-[10px]"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        className={`lg:hidden fixed inset-0 top-16 z-overlay bg-ink/25 transition-opacity duration-base ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-nav"
        ref={mobileNavRef}
        hidden={!mobileOpen}
        className="lg:hidden absolute inset-x-0 top-16 z-nav bg-canvas border-b border-line max-h-[calc(100dvh-4rem)] overflow-y-auto"
      >
        <ul className="container-main py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.label} className="border-b border-line last:border-0 py-1">
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`flex items-center min-h-[48px] text-body-lg font-semibold ${
                  isActive(pathname, link.href) ? "text-brand-700" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
              {"children" in link && (
                <ul className="pb-2 pl-4 border-l border-line ml-1">
                  {link.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        aria-current={pathname === child.href ? "page" : undefined}
                        className={`flex items-center min-h-[44px] text-body ${
                          pathname === child.href ? "text-brand-700 font-semibold" : "text-ink-soft active:text-ink"
                        }`}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li className="pt-5 pb-2">
            <Button href="/contact" size="md" className="w-full">
              {CTA_LABEL}
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
