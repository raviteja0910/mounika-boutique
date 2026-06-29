"use client";

import React from "react";
import { Product } from "../lib/services";
import ProductCard from "./ProductCard";
import { ShoppingBag } from "lucide-react";

interface ProductGridProps {
  products: Product[];
  loading: boolean;
}

export default function ProductGrid({ products, loading }: ProductGridProps) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        {/* Loading Spinner */}
        <div className="relative flex items-center justify-center">
          <div className="h-12 w-12 rounded-full border-4 border-pistachio/30 border-t-forest animate-spin" />
        </div>
        <p className="mt-4 text-xs font-semibold text-forest/60 tracking-wider uppercase font-sans animate-pulse">
          Seeding boutique fabrics...
        </p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20 bg-ivory-dark rounded-3xl border border-forest/5 max-w-lg mx-auto px-6">
        <ShoppingBag className="h-12 w-12 text-forest/20 mx-auto mb-4" />
        <h3 className="font-serif text-lg font-bold text-forest mb-2">No Items Found</h3>
        <p className="text-forest/65 font-sans text-sm">
          We are currently replenishing our designs for this collection. Please check back soon or browse other categories!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 pb-16">
      {products.map((product) => (
        <div
          key={product.id}
          className="animate-slide-up"
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
