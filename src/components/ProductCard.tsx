"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "../lib/services";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../lib/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to first size or Free Size
    const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : "Free Size";
    addToCart(product, defaultSize, 1);
  };

  const hasMultipleImages = product.images.length > 1;

  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col h-full bg-ivory border border-forest/5 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 ease-out"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-ivory-dark">
        {/* Category Label Overlay */}
        <span className="absolute top-4 left-4 z-20 bg-ivory/90 text-forest text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-sm border border-forest/5 font-sans">
          {product.category}
        </span>

        {/* Primary Image */}
        <img
          src={product.images[0]}
          alt={product.title}
          className={`h-full w-full object-cover object-center transition-all duration-700 ease-out ${
            isHovered && hasMultipleImages ? "opacity-0 scale-105" : "opacity-100 scale-100"
          }`}
        />

        {/* Hover Secondary Image */}
        {hasMultipleImages && (
          <img
            src={product.images[1]}
            alt={product.title}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
              isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          />
        )}

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-forest/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 z-10">
          <button
            onClick={handleQuickAdd}
            className="flex items-center space-x-2 bg-ivory text-forest font-sans text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-full shadow-lg border border-forest/10 hover:bg-forest hover:text-ivory transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>QUICK ADD</span>
          </button>
        </div>
      </div>

      {/* Metadata Detail Frame */}
      <div className="flex flex-1 flex-col p-5 bg-ivory">
        {/* Sizes banner list */}
        <div className="flex flex-wrap gap-1 mb-2">
          {product.sizes.map((size) => (
            <span
              key={size}
              className="text-[9px] font-bold font-sans text-forest/40 border border-forest/10 px-1.5 py-0.5 rounded"
            >
              {size}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-serif text-base font-bold text-forest group-hover:text-forest/80 line-clamp-1 mb-1 transition-colors">
          {product.title}
        </h3>

        {/* Price */}
        <p className="font-sans text-sm font-semibold text-forest mt-auto">
          ₹{product.price.toLocaleString("en-IN")}
        </p>
      </div>
    </Link>
  );
}
