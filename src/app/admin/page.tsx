"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "../../lib/context/AuthContext";
import { fetchProducts, addProduct, Product } from "../../lib/services";
import {
  Lock,
  Plus,
  LogOut,
  Upload,
  CheckCircle,
  AlertCircle,
  Grid,
  Sparkles,
  ShoppingBag,
  X
} from "lucide-react";

export default function AdminPage() {
  const { user, login, logout, loading: authLoading } = useAuth();

  // Authentication states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Sarees");
  const [description, setDescription] = useState("");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  // Action states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadError, setUploadError] = useState("");

  // Inventory states
  const [inventory, setInventory] = useState<Product[]>([]);
  const [inventoryLoading, setInventoryLoading] = useState(false);

  // Sizing Options
  const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

  // Fetch current inventory
  const loadInventory = async () => {
    setInventoryLoading(true);
    try {
      const data = await fetchProducts();
      setInventory(data);
    } catch (e) {
      console.error("Failed to load inventory:", e);
    } finally {
      setInventoryLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadInventory();
    }
  }, [user]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setIsLoggingIn(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setAuthError(err.message || "Failed to authenticate.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSizeToggle = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setImageFiles((prev) => [...prev, ...files]);

      // Generate previews
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreviews((prev) => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemoveImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError("");
    setUploadSuccess(false);

    if (imageFiles.length === 0) {
      setUploadError("Please upload at least one image.");
      return;
    }

    if (selectedSizes.length === 0) {
      setUploadError("Please select at least one size.");
      return;
    }

    setIsUploading(true);
    try {
      await addProduct(
        {
          title,
          price: Number(price),
          category,
          description,
          sizes: selectedSizes,
        },
        imageFiles
      );

      // Reset form on success
      setTitle("");
      setPrice("");
      setCategory("Sarees");
      setDescription("");
      setSelectedSizes([]);
      setImageFiles([]);
      setImagePreviews([]);
      setUploadSuccess(true);
      
      // Reload inventory
      loadInventory();
      
      setTimeout(() => {
        setUploadSuccess(false);
      }, 3000);
    } catch (err: any) {
      setUploadError(err.message || "Failed to upload product.");
    } finally {
      setIsUploading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex-grow flex items-center justify-center py-20 bg-ivory">
        <div className="h-10 w-10 rounded-full border-4 border-pistachio/35 border-t-forest animate-spin" />
      </div>
    );
  }

  // 1. UNAUTHENTICATED: Show Premium Auth Portal
  if (!user) {
    return (
      <div className="flex-grow flex items-center justify-center px-4 py-20 bg-ivory">
        <div className="w-full max-w-md bg-ivory rounded-3xl p-8 shadow-2xl border border-forest/10 glassmorphism animate-slide-up">
          <div className="text-center mb-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest/5 text-forest mb-4 border border-forest/10">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-forest">Admin Login</h2>
            <p className="text-xs font-sans text-forest/60 mt-1 uppercase tracking-widest">
              Mounika Boutique Portal
            </p>
          </div>

          {authError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-250 flex items-start space-x-3 text-red-800 text-xs">
              <AlertCircle className="h-4.5 w-4.5 flex-shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-forest/75 mb-2 font-sans">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@mounika.com"
                className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-ivory-dark text-forest focus:outline-none focus:ring-1 focus:ring-forest text-sm font-sans"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-forest/75 mb-2 font-sans">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-ivory-dark text-forest focus:outline-none focus:ring-1 focus:ring-forest text-sm font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3.5 rounded-full bg-forest text-ivory text-xs font-bold tracking-widest uppercase hover:bg-forest/90 transition-all duration-300 transform active:scale-95 flex items-center justify-center cursor-pointer shadow-md"
            >
              {isLoggingIn ? "Authenticating..." : "SECURE LOGIN"}
            </button>
          </form>

          {/* Fallback info block */}
          <div className="mt-8 pt-6 border-t border-forest/10 text-center">
            <p className="text-[10px] text-forest/50 font-sans leading-relaxed">
              💡 Running in demo mode? Sign in using: <br />
              <span className="font-bold text-forest/80">admin@mounika.com</span> /{" "}
              <span className="font-bold text-forest/80">admin123</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED: Show Admin Dashboard
  return (
    <div className="flex-grow bg-ivory py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 border-b border-forest/10 mb-10 gap-4">
          <div>
            <span className="text-[10px] font-bold text-pistachio tracking-[0.25em] uppercase font-sans">
              CONTROL PANEL
            </span>
            <h1 className="font-serif text-3xl font-bold text-forest mt-1">
              Boutique Dashboard
            </h1>
            <p className="text-xs text-forest/60 font-sans mt-0.5">
              Logged in as <span className="font-bold">{user.email}</span>
            </p>
          </div>
          <button
            onClick={logout}
            className="flex items-center space-x-2 bg-ivory text-forest border border-forest/20 hover:bg-red-50 hover:text-red-800 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 transform active:scale-95 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>LOGOUT SESSION</span>
          </button>
        </div>

        {/* Dashboard Panels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* UPLOAD FORM (Col Span 2) */}
          <div className="lg:col-span-2 bg-ivory border border-forest/10 p-6 md:p-8 rounded-3xl shadow-lg glassmorphism">
            <div className="flex items-center space-x-2.5 mb-6">
              <Plus className="h-5 w-5 text-forest" />
              <h2 className="font-serif text-xl font-bold text-forest">Add Designer Silhouette</h2>
            </div>

            {uploadSuccess && (
              <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-250 flex items-center space-x-3 text-green-800 text-xs">
                <CheckCircle className="h-5 w-5 flex-shrink-0" />
                <span>Product uploaded and added to catalog successfully!</span>
              </div>
            )}

            {uploadError && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-250 flex items-start space-x-3 text-red-800 text-xs">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            <form onSubmit={handleProductSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-forest/75 mb-2 font-sans">
                    Product Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Ivory Banarasi Silk Saree"
                    className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-ivory-dark text-forest focus:outline-none focus:ring-1 focus:ring-forest text-sm font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-forest/75 mb-2 font-sans">
                    Price (₹ INR)
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 3500"
                    className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-ivory-dark text-forest focus:outline-none focus:ring-1 focus:ring-forest text-sm font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-forest/75 mb-2 font-sans">
                    Category Filter
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-ivory-dark text-forest focus:outline-none focus:ring-1 focus:ring-forest text-sm font-sans"
                  >
                    <option value="Sarees">Sarees</option>
                    <option value="Kurtas">Kurtas</option>
                    <option value="Festive Wear">Festive Wear</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-forest/75 mb-2 font-sans">
                    Size Tags (Select all that apply)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SIZE_OPTIONS.map((size) => {
                      const isChecked = selectedSizes.includes(size);
                      return (
                        <button
                          type="button"
                          key={size}
                          onClick={() => handleSizeToggle(size)}
                          className={`px-3 py-1.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                            isChecked
                              ? "bg-forest border-forest text-ivory"
                              : "bg-ivory-dark border-forest/10 text-forest/70 hover:bg-forest/5"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-forest/75 mb-2 font-sans">
                  Description & Craft Details
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the fabric weaves, stitching design, zari threads, length, wash care instructions, etc..."
                  className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-ivory-dark text-forest focus:outline-none focus:ring-1 focus:ring-forest text-sm font-sans"
                />
              </div>

              {/* Multi-Image upload */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-forest/75 mb-2 font-sans">
                  Apparel Images
                </label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-forest/15 border-dashed rounded-lg cursor-pointer bg-ivory-dark hover:bg-forest/5 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 text-forest/50 mb-2" />
                      <p className="text-xs font-semibold text-forest/70 font-sans">
                        Click to upload apparel images
                      </p>
                      <p className="text-[10px] text-forest/50 font-sans mt-0.5">
                        PNG, JPG or WEBP (Multiple allowed)
                      </p>
                    </div>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Selected Previews Grid */}
                {imagePreviews.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mt-4">
                    {imagePreviews.map((preview, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-square rounded-md overflow-hidden border border-forest/10"
                      >
                        <img
                          src={preview}
                          alt="preview"
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 bg-red-650 text-white rounded-full p-0.5 hover:bg-red-800 transition-colors shadow-sm"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isUploading}
                className="w-full max-w-xs mx-auto py-3.5 rounded-full bg-forest text-ivory text-xs font-bold tracking-widest uppercase hover:bg-forest/90 transition-all duration-300 transform active:scale-95 flex items-center justify-center cursor-pointer shadow-md"
              >
                {isUploading ? (
                  <>
                    <div className="h-4 w-4 rounded-full border-2 border-ivory/30 border-t-ivory animate-spin mr-2" />
                    <span>UPLOADING IMAGES & POSTING...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    <span>PUBLISH APPAREL</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* INVENTORY LIST (Col Span 1) */}
          <div className="bg-ivory border border-forest/10 p-6 rounded-3xl shadow-lg flex flex-col h-[750px] overflow-hidden glassmorphism">
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-forest/10">
              <div className="flex items-center space-x-2">
                <Grid className="h-5 w-5 text-forest" />
                <h2 className="font-serif text-lg font-bold text-forest">Live Inventory</h2>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-forest/5 text-forest rounded-full border border-forest/10">
                {inventory.length} designs
              </span>
            </div>

            {/* Inventory Scroll Wrapper */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {inventoryLoading ? (
                <div className="h-full flex items-center justify-center">
                  <div className="h-8 w-8 rounded-full border-4 border-pistachio/35 border-t-forest animate-spin" />
                </div>
              ) : inventory.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="h-10 w-10 text-forest/20 mb-2" />
                  <p className="text-xs text-forest/65">No items published yet</p>
                </div>
              ) : (
                inventory.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center space-x-3 p-3 bg-ivory-dark rounded-xl border border-forest/5 shadow-sm hover:border-pistachio/40 transition-colors duration-250"
                  >
                    <div className="h-16 w-12 rounded overflow-hidden border border-forest/10 bg-ivory flex-shrink-0">
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-forest truncate">{item.title}</h4>
                      <p className="text-[10px] font-semibold text-pistachio/90 tracking-wide uppercase font-sans mt-0.5">
                        {item.category}
                      </p>
                      <p className="text-xs font-bold text-forest mt-1">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
