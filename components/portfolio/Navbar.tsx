"use client";

import { track } from "@vercel/analytics";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CommandPalette from "@/components/portfolio/CommandPalette";
import ThemeToggle from "@/components/ThemeToggle";
import { IconClose, IconMenu } from "@/components/icons";
import { CV_CONTACT } from "@/lib/cv-content";

const NAV_ITEMS = [
  { href: "/#systems", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#services", label: "Hire me" },
  { href: "/#stack", label: "Skills" },
  { href: "/#blog", label: "Writing" },
  { href: "/play", label: "Play" },
  { href: "/#contact", label: "Contact" },
];

function hashOf(href: string) {
  const index = href.indexOf("#");
  return index >= 0 ? href.slice(index) : "";
}

function itemKey(href: string) {
  return hashOf(href) || href;
}

export default function Navbar() {
  const pathname = usePathname();
  const [activeHref, setActiveHref] = useState("#hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => hashOf(item.href).slice(1)).filter(
      Boolean,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const activeKey = pathname === "/play" ? "/play" : activeHref;

  // Measure the active link after layout (never during render) and on resize.
  useEffect(() => {
    function measure() {
      const navRect = navRef.current?.getBoundingClientRect();
      const activeRect = itemRefs.current.get(activeKey)?.getBoundingClientRect();
      setIndicatorStyle(
        navRect && activeRect
          ? { left: activeRect.left - navRect.left, width: activeRect.width }
          : { left: 0, width: 0 },
      );
    }
    const frame = window.requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [activeKey]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const hash = hashOf(href);
    if (hash) setActiveHref(hash);
  };

  return (
    <>
      <CommandPalette />
      <header
        className={`fixed left-4 right-4 top-4 z-50 font-mono transition-all duration-300 lg:left-6 lg:right-6 lg:top-5 ${
          scrolled ? "glass-nav" : "border border-transparent bg-background/60 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-5">
          <Link href="/#hero" className="group flex cursor-pointer items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center">
              <div
                className="logo-spin-border absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 55%, var(--accent-cyan) 75%, var(--accent-green) 85%, transparent 95%)",
                  padding: "1.5px",
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
              <div className="relative flex h-full w-full items-center justify-center rounded-full bg-card text-xs font-semibold text-dash-cyan transition-colors duration-200 group-hover:text-dash-green">
                JG
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted">
                DevOps / SRE
              </span>
              <span className="font-heading text-sm font-semibold text-heading">
                Jayanth G B
              </span>
            </div>
          </Link>

          <nav ref={navRef} className="relative hidden gap-0.5 text-xs lg:flex">
            {NAV_ITEMS.map((item) => {
              const key = itemKey(item.href);
              const isActive = key === activeKey;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  ref={(el) => {
                    if (el) itemRefs.current.set(key, el);
                  }}
                  className={`nav-link relative z-10 cursor-pointer rounded px-2.5 py-1.5 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <motion.div
              className="absolute bottom-0 h-0.5 rounded-full bg-dash-green shadow-[0_0_8px_var(--accent-green)]"
              animate={indicatorStyle}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <a
              href={CV_CONTACT.calendly.url}
              onClick={() => track("book_call")}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-accent-cyan px-3 py-1.5 font-mono text-xs font-medium text-[var(--btn-primary-fg)] transition-colors duration-200 hover:bg-dash-cyan-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
            >
              Book a call
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="cursor-pointer rounded-lg border border-card-border p-2 text-muted transition-colors duration-200 hover:border-accent-cyan hover:text-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
            >
            {mobileOpen ? <IconClose /> : <IconMenu />}
          </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed bottom-4 right-4 top-20 z-50 w-64 overflow-y-auto rounded-xl border border-card-border bg-card/95 p-4 font-mono text-sm backdrop-blur-xl lg:hidden"
            >
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = itemKey(item.href) === activeKey;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => handleNavClick(item.href)}
                        className={`nav-link block cursor-pointer rounded-lg px-3 py-2.5 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                          isActive ? "is-active bg-accent-cyan/10" : "hover-surface"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <a
                href={CV_CONTACT.calendly.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  track("book_call");
                  setMobileOpen(false);
                }}
                className="mt-3 block rounded-md bg-accent-cyan px-3 py-2.5 text-center font-mono text-sm font-medium text-[var(--btn-primary-fg)]"
              >
                Book a call
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
