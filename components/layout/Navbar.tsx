"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { navigation, siteConfig } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/[0.07] bg-ink/80 py-3 backdrop-blur-xl"
          : "py-5"
      }`}
    >
      <Container className="flex items-center justify-between">
        <a href="#top" onClick={() => setOpen(false)}>
          <Logo useBrandMark />
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              className="text-sm text-white/55 transition-colors hover:text-white"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="hidden rounded-full bg-white px-5 py-2.5 text-xs font-bold text-black transition-transform hover:-translate-y-0.5 md:block"
          href={siteConfig.consultation}
          target="_blank"
          rel="noreferrer"
        >
          Book Consultation
        </a>
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </Container>
      {open ? (
        <nav className="mx-5 mt-3 rounded-2xl border border-white/10 bg-[#0a0a0a] p-3 md:hidden">
          {navigation.map((item) => (
            <a
              key={item.href}
              className="block rounded-xl px-4 py-3 text-sm text-white/70 hover:bg-white/5"
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="mt-2 block rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-black"
            href={siteConfig.consultation}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Book Consultation
          </a>
        </nav>
      ) : null}
    </header>
  );
}
