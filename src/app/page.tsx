"use client";

import React, { useState, useEffect } from "react";
import HeroCarousel from "../components/HeroCarousel";
import CategoryFilters from "../components/CategoryFilters";
import ProductGrid from "../components/ProductGrid";
import { fetchProducts, Product } from "../lib/services";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("");

  // Load products dynamically based on category
  const loadProducts = async (category: string) => {
    setLoading(true);
    try {
      const data = await fetchProducts(category);
      setProducts(data);
    } catch (error) {
      console.error("Failed to load products:", error);
    } finally {
      setLoading(false);
    }
  };

  // Synchronize category state with SearchParams or events on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("category");
      if (cat) {
        setActiveCategory(cat);
        loadProducts(cat);
      } else {
        loadProducts("");
      }
    }
  }, []);

  // Update whenever active category updates
  useEffect(() => {
    loadProducts(activeCategory);
  }, [activeCategory]);

  // Hook custom event triggers and local storage upload refreshes
  useEffect(() => {
    const handleCategoryEvent = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const cat = customEvent.detail || "";
      setActiveCategory(cat);
    };

    const handleStorageUpdate = () => {
      loadProducts(activeCategory);
    };

    window.addEventListener("filter_category", handleCategoryEvent);
    window.addEventListener("storage", handleStorageUpdate);

    return () => {
      window.removeEventListener("filter_category", handleCategoryEvent);
      window.removeEventListener("storage", handleStorageUpdate);
    };
  }, [activeCategory]);

  return (
    <div className="bg-ivory min-h-screen">
      {/* Dynamic Hero Carousel */}
      <HeroCarousel />

      {/* Intro section inspired by Madhurika Attires layout */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-wide text-forest mb-4">
          Unveil Timeless Elegance
        </h1>
        <div className="h-0.5 w-24 bg-pistachio mx-auto mb-6" />
        <p className="font-sans text-sm md:text-base text-forest/75 max-w-2xl mx-auto leading-relaxed">
          Step into our sanctuary of handcrafted clothing, where age-old Indian loom techniques meet contemporary fashion styles. Explore our catalog of fine weaves, royal brocades, and embroidery highlights curated just for your festive needs.
        </p>
      </section>

      {/* Product Showcase Collection Grid */}
      <section id="product-showcase" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        {/* Category Filters */}
        <CategoryFilters
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Collection Heading */}
        <div className="flex flex-col items-center mb-10">
          <h2 className="font-serif text-xl md:text-2xl font-bold text-forest uppercase tracking-widest">
            {activeCategory === "" ? "Our Whole Catalog" : activeCategory}
          </h2>
          <span className="text-[10px] font-bold text-pistachio tracking-[0.2em] uppercase mt-1">
            {products.length} {products.length === 1 ? "design" : "designs"} available
          </span>
        </div>

        {/* Responsive Product Showcase Grid */}
        <ProductGrid products={products} loading={loading} />
      </section>
    </div>
  );
}
