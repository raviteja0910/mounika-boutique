"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "../lib/context/CartContext";
import { useAuth } from "../lib/context/AuthContext";
import { ShoppingBag, Menu, X, User, LayoutDashboard, LogOut } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { openCart, cartCount } = useCart();
  const { user, logout } = useAuth();

  const handleNavClick = (category?: string) => {
    setIsOpen(false);
    if (pathname === "/") {
      if (category) {
        // Trigger a custom event to filter products on the same page
        window.dispatchEvent(
          new CustomEvent("filter_category", { detail: category })
        );
      } else {
        window.dispatchEvent(
          new CustomEvent("filter_category", { detail: "" })
        );
      }
    } else {
      router.push(category ? `/?category=${category}` : "/");
    }
  };

  const navLinks = [
    { name: "Home", onClick: () => handleNavClick() },
    { name: "Sarees", onClick: () => handleNavClick("Sarees") },
    { name: "Kurtas", onClick: () => handleNavClick("Kurtas") },
    { name: "Festive Wear", onClick: () => handleNavClick("Festive Wear") },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full glassmorphism transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex flex-col">
              <span className="font-serif text-2xl tracking-widest font-bold text-forest">
                MOUNIKA
              </span>
              <span className="text-[10px] tracking-[0.25em] font-sans uppercase -mt-1 text-forest/70 text-center">
                Boutique
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={link.onClick}
                className="font-sans text-sm font-medium text-forest/80 hover:text-forest transition-colors duration-200 cursor-pointer relative py-2 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-pistachio after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Icons Bar */}
          <div className="flex items-center space-x-4">
            {/* Admin Shortcuts */}
            {user ? (
              <div className="hidden sm:flex items-center space-x-3">
                <Link
                  href="/admin"
                  className="flex items-center space-x-1.5 text-xs font-medium bg-forest text-ivory px-3 py-1.5 rounded-full hover:bg-forest/90 transition-colors duration-200"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-2 text-forest/75 hover:text-forest hover:bg-forest/5 rounded-full transition-colors duration-200"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link
                href="/admin"
                className="p-2 text-forest/75 hover:text-forest hover:bg-forest/5 rounded-full transition-colors duration-200"
                title="Admin Sign In"
              >
                <User className="h-5 w-5" />
              </Link>
            )}

            {/* Shopping Bag Trigger */}
            <button
              onClick={openCart}
              className="group relative p-2.5 text-forest hover:bg-forest/5 rounded-full transition-all duration-300 cursor-pointer"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="h-6 w-6 transition-transform group-hover:scale-105" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-pistachio text-[10px] font-bold text-forest animate-fade-in shadow-sm border border-ivory">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-forest hover:bg-forest/5 rounded-full transition-colors duration-200"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden animate-slide-down bg-ivory border-b border-forest/10 px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={link.onClick}
              className="block w-full text-left font-sans text-base font-medium text-forest/80 hover:text-forest py-2.5 px-3 rounded-lg hover:bg-forest/5 transition-colors duration-200"
            >
              {link.name}
            </button>
          ))}
          {user && (
            <div className="border-t border-forest/10 pt-3 flex items-center justify-between px-3">
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-2 text-sm font-medium text-forest hover:underline"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Admin Dashboard</span>
              </Link>
              <button
                onClick={() => {
                  setIsOpen(false);
                  logout();
                }}
                className="flex items-center space-x-2 text-sm font-medium text-red-700 hover:underline"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
