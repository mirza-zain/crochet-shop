"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { BagIcon, CloseIcon, MenuIcon, YarnMark } from "@/components/icons";

const navLinks = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop#shades", label: "Shop by color" },
  { href: "/about", label: "Our story" },
];

export function SiteHeader() {
  const { itemCount, ready, openDrawer } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-espresso text-cream text-center text-xs sm:text-[13px] tracking-wide py-2.5 px-4">
        <p>
          Handmade in small batches &middot; Crafted stitch by stitch
        </p>
      </div>
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-line">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-espresso hover:bg-sand transition-colors lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>

          <Link
            href="/"
            className="flex items-center gap-2.5 text-espresso group"
            aria-label="breezeweave — home"
          >
            <YarnMark className="h-8 w-8 text-terracotta transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-display text-[22px] sm:text-2xl font-semibold tracking-tight">
              breeze<span className="text-terracotta italic">weave</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-espresso/80 hover:text-terracotta transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openDrawer}
              className="relative inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-sm font-medium text-espresso hover:border-terracotta/50 hover:text-terracotta transition-colors"
              aria-label={`Open shopping bag${ready ? `, ${itemCount} items` : ""}`}
            >
              <BagIcon className="h-[18px] w-[18px]" />
              <span className="hidden sm:inline">Bag</span>
              {ready && itemCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta px-1 text-[11px] font-semibold text-white">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            className="border-t border-line bg-paper px-4 py-4 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col divide-y divide-line/70">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-base font-medium text-espresso hover:text-terracotta"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-medium text-espresso hover:text-terracotta"
              >
                View full bag
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
