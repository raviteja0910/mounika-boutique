"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useCart } from "../lib/context/CartContext";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle } from "lucide-react";

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart,
  } = useCart();

  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      clearCart();
      closeCart();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-forest/40 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
        onClick={closeCart}
      />

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        {/* Sliding Panel */}
        <div className="w-screen max-w-md transform bg-ivory shadow-2xl transition-all duration-300 ease-in-out border-l border-forest/10 flex flex-col h-full animate-slide-left">
          {/* Header */}
          <div className="px-6 py-6 border-b border-forest/10 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-5 w-5 text-forest" />
              <h2 className="text-lg font-serif font-bold text-forest">Your Shopping Bag</h2>
            </div>
            <button
              onClick={closeCart}
              className="p-1 rounded-full text-forest/70 hover:text-forest hover:bg-forest/5 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Checkout Success Screen */}
          {checkoutSuccess ? (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <CheckCircle className="h-16 w-16 text-forest animate-bounce mb-4" />
              <h3 className="font-serif text-2xl font-bold text-forest mb-2">Order Confirmed!</h3>
              <p className="text-forest/70 text-sm max-w-xs">
                Thank you for shopping at Mounika Boutique. We have received your mock order and are preparing it.
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <ShoppingBag className="h-12 w-12 text-forest/30 mb-3" />
                    <p className="text-forest/60 font-sans text-sm">Your bag is empty</p>
                    <button
                      onClick={closeCart}
                      className="mt-4 text-xs font-semibold uppercase tracking-wider text-forest border-b border-forest pb-0.5 hover:border-pistachio transition-colors"
                    >
                      Browse Products
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedSize}`}
                      className="flex py-4 border-b border-forest/5 items-start space-x-4 animate-fade-in"
                    >
                      {/* Product Thumbnail */}
                      <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-md border border-forest/10 bg-ivory-dark">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>

                      {/* Product Metadata */}
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between text-sm font-medium text-forest">
                          <h4 className="font-serif line-clamp-1">{item.product.title}</h4>
                          <p className="ml-4 font-semibold">₹{item.product.price * item.quantity}</p>
                        </div>
                        <p className="mt-1 text-xs text-forest/65 font-sans">
                          Size: <span className="font-bold text-forest">{item.selectedSize}</span>
                        </p>

                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity selector */}
                          <div className="flex items-center border border-forest/20 rounded-md bg-ivory-dark">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)
                              }
                              className="px-2 py-1 text-forest hover:bg-forest/5 transition-colors"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-xs font-semibold font-sans text-forest">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)
                              }
                              className="px-2 py-1 text-forest hover:bg-forest/5 transition-colors"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          {/* Remove button */}
                          <button
                            onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                            className="text-forest/50 hover:text-red-700 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Section */}
              {cartItems.length > 0 && (
                <div className="border-t border-forest/10 px-6 py-6 bg-ivory-dark">
                  <div className="flex justify-between text-base font-medium text-forest">
                    <p className="font-serif">Subtotal</p>
                    <p className="font-semibold text-lg">₹{cartTotal}</p>
                  </div>
                  <p className="mt-1 text-xs text-forest/60">
                    Shipping and taxes calculated at checkout. Enjoy free shipping on all items!
                  </p>
                  <div className="mt-6">
                    <button
                      onClick={handleCheckout}
                      className="w-full flex items-center justify-center rounded-full bg-forest text-ivory px-6 py-3.5 text-sm font-semibold tracking-wider hover:bg-forest/90 transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.99] cursor-pointer"
                    >
                      PROCEED TO CHECKOUT
                    </button>
                  </div>
                  <div className="mt-4 flex justify-center text-center text-xs">
                    <button
                      type="button"
                      className="font-medium text-forest hover:text-forest/80 underline decoration-pistachio decoration-2 underline-offset-4"
                      onClick={closeCart}
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
