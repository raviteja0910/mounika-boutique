"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { fetchProductById, Product } from "../../../lib/services";
import { useCart } from "../../../lib/context/CartContext";
import { ArrowLeft, ShoppingBag, CheckCircle, ChevronRight } from "lucide-react";

export default function ProductDetailPage() {
  const { id } = useParams();
  const productId = id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [sizeError, setSizeError] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    async function getProduct() {
      setLoading(true);
      try {
        const item = await fetchProductById(productId);
        setProduct(item);
        // Default select first size if available and only one size exists
        if (item && item.sizes.length === 1) {
          setSelectedSize(item.sizes[0]);
        }
      } catch (error) {
        console.error("Failed to load product details:", error);
      } finally {
        setLoading(false);
      }
    }
    getProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedSize) {
      setSizeError(true);
      return;
    }

    setSizeError(false);
    setIsAdding(true);

    // Simulate transition
    setTimeout(() => {
      addToCart(product, selectedSize, 1);
      setIsAdding(false);
      setAddSuccess(true);
      setTimeout(() => {
        setAddSuccess(false);
      }, 2000);
    }, 800);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 animate-pulse">
        <div className="h-6 w-32 bg-forest/10 rounded mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-[3/4] bg-forest/10 rounded-2xl w-full" />
          <div className="space-y-6">
            <div className="h-4 w-20 bg-forest/10 rounded" />
            <div className="h-10 w-3/4 bg-forest/10 rounded" />
            <div className="h-6 w-1/4 bg-forest/10 rounded" />
            <div className="h-24 w-full bg-forest/10 rounded" />
            <div className="h-12 w-1/2 bg-forest/10 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="font-serif text-3xl font-bold text-forest mb-4">Design Not Found</h2>
        <p className="text-forest/70 font-sans mb-8">
          The weave or apparel catalog index you followed does not exist.
        </p>
        <Link
          href="/"
          className="inline-flex items-center space-x-2 bg-forest text-ivory px-6 py-3 rounded-full hover:bg-forest/90 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Marketplace</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-ivory min-h-screen pb-20">
      {/* Breadcrumbs Banner */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-4 text-xs font-medium tracking-wider uppercase text-forest/50 flex items-center space-x-2 font-sans">
        <Link href="/" className="hover:text-forest transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="cursor-pointer hover:text-forest transition-colors" onClick={() => {
          window.dispatchEvent(new CustomEvent("filter_category", { detail: product.category }));
          window.location.href = `/?category=${product.category}`;
        }}>
          {product.category}
        </span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-forest truncate max-w-[150px] sm:max-w-none">{product.title}</span>
      </div>

      {/* Main Grid Product layout */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Gallery */}
          <div className="flex flex-col space-y-4">
            {/* Primary Main Image */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-forest/10 bg-ivory-dark shadow-md">
              <img
                src={product.images[activeImageIndex]}
                alt={product.title}
                className="h-full w-full object-cover object-center transition-all duration-500"
              />
            </div>

            {/* Thumbnails list */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto py-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-md border transition-all duration-200 cursor-pointer ${
                      idx === activeImageIndex
                        ? "border-forest ring-1 ring-forest"
                        : "border-forest/10 hover:border-forest/40"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.title} view ${idx + 1}`}
                      className="h-full w-full object-cover object-center"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Detail Info */}
          <div className="space-y-6 md:py-4">
            <div>
              <span className="text-xs font-bold text-pistachio tracking-[0.2em] uppercase font-sans">
                {product.category}
              </span>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-forest mt-1 mb-2">
                {product.title}
              </h1>
              <p className="font-sans text-xl font-bold text-forest">
                ₹{product.price.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="border-t border-b border-forest/10 py-6">
              <h3 className="text-xs font-bold tracking-widest text-forest uppercase mb-3 font-sans">
                Product Description
              </h3>
              <p className="font-sans text-sm md:text-base text-forest/75 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Sizing array selection */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xs font-bold tracking-widest text-forest uppercase font-sans">
                  Select Size
                </h3>
                {sizeError && (
                  <span className="text-xs font-bold text-red-650 font-sans animate-pulse">
                    Please select a size first
                  </span>
                )}
              </div>
              
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={`min-w-[48px] h-11 px-4 text-xs font-semibold rounded-md border font-sans tracking-wide transition-all duration-300 transform active:scale-95 cursor-pointer ${
                        isSelected
                          ? "bg-forest border-forest text-ivory shadow-sm"
                          : "bg-ivory border-forest/15 text-forest/85 hover:bg-forest/5 hover:border-forest/40"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cart Actions */}
            <div className="pt-4">
              <button
                onClick={handleAddToCart}
                disabled={isAdding}
                className={`w-full max-w-md flex items-center justify-center space-x-2 rounded-full py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300 transform active:scale-[0.98] shadow-md hover:shadow-lg cursor-pointer ${
                  addSuccess
                    ? "bg-green-700 text-ivory hover:bg-green-805"
                    : "bg-forest text-ivory hover:bg-forest/90"
                }`}
              >
                {isAdding ? (
                  <>
                    <div className="h-4 w-4 rounded-full border-2 border-ivory/30 border-t-ivory animate-spin mr-2" />
                    <span>Adding to Bag...</span>
                  </>
                ) : addSuccess ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    <span>Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
            </div>
            
            {/* Guarantee list */}
            <div className="pt-6 grid grid-cols-3 gap-4 text-center border-t border-forest/10 mt-8">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-forest tracking-wider uppercase font-sans">100% Authentic</span>
                <p className="text-[10px] text-forest/60">Genuine handloom</p>
              </div>
              <div className="space-y-1 border-l border-r border-forest/10">
                <span className="text-[10px] font-bold text-forest tracking-wider uppercase font-sans">Free Shipping</span>
                <p className="text-[10px] text-forest/60">Pan India delivery</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-forest tracking-wider uppercase font-sans">Easy Swaps</span>
                <p className="text-[10px] text-forest/60">7-day replacement</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
