import { auth, db, isFirebaseConfigured } from "./firebase";
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  query,
  orderBy,
  Timestamp
} from "firebase/firestore";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from "firebase/auth";

export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  sizes: string[];
  category: string;
  images: string[];
  createdAt: string;
}

// Pre-seeded products to ensure the store looks beautiful instantly
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "seed-saree-1",
    title: "Peach Blossom Banarasi Silk Saree",
    price: 4200,
    description: "Exquisite hand-woven Banarasi silk saree in soft peach pink, featuring intricate pure zari brocade borders and a gorgeous matching pallu. Elegantly finished with hand-tied tassels. Perfect for weddings, luxury ethnic dinners, and premium festive events.",
    sizes: ["Free Size"],
    category: "Sarees",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200"
    ],
    createdAt: new Date("2026-06-01T12:00:00Z").toISOString(),
  },
  {
    id: "seed-kurta-1",
    title: "Royal Emerald Gotta Patti Anarkali Kurta",
    price: 2750,
    description: "Deep emerald green Anarkali kurta crafted from premium cotton-silk blend. Highlighted with delicate gotta patti hand embroidery along the neckline and border, paired with an elegant matching dupatta. Breathable, comfortable, and regal.",
    sizes: ["S", "M", "L", "XL"],
    category: "Kurtas",
    images: [
      "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=1200"
    ],
    createdAt: new Date("2026-06-05T12:00:00Z").toISOString(),
  },
  {
    id: "seed-festive-1",
    title: "Gilded White Mirror-Work Lehenga Set",
    price: 6800,
    description: "Stunning ivory white and gold festive lehenga choli embellished with heavy mirror work and golden thread embroidery. Includes a custom-tailored blouse, high-flare flared skirt, and a sheer georgette dupatta that captures the spirit of Diwali and ethnic celebrations.",
    sizes: ["XS", "S", "M", "L"],
    category: "Festive Wear",
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1200"
    ],
    createdAt: new Date("2026-06-10T12:00:00Z").toISOString(),
  }
];

// Helper to get products from local storage in mock mode
const getMockProducts = (): Product[] => {
  if (typeof window === "undefined") return DEFAULT_PRODUCTS;
  const stored = localStorage.getItem("boutique_products");
  if (!stored) {
    localStorage.setItem("boutique_products", JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return DEFAULT_PRODUCTS;
  }
};

// Helper to save products to local storage in mock mode
const saveMockProducts = (products: Product[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("boutique_products", JSON.stringify(products));
  }
};

/* ============================================================================
   1. PRODUCTS SERVICE API
   ============================================================================ */

/**
 * Fetch products from Firestore or LocalStorage mock store
 */
export async function fetchProducts(categoryFilter?: string): Promise<Product[]> {
  if (isFirebaseConfigured && db) {
    try {
      const productsRef = collection(db, "products");
      const q = query(productsRef, orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const items: Product[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        items.push({
          id: docSnap.id,
          title: data.title || "",
          price: Number(data.price) || 0,
          description: data.description || "",
          sizes: data.sizes || [],
          category: data.category || "",
          images: data.images || [],
          createdAt: data.createdAt instanceof Timestamp 
            ? data.createdAt.toDate().toISOString()
            : data.createdAt || new Date().toISOString()
        });
      });
      
      // Filter by category if filter is applied
      if (categoryFilter) {
        return items.filter(
          (p) => p.category.toLowerCase() === categoryFilter.toLowerCase()
        );
      }
      return items;
    } catch (error) {
      console.error("Failed to fetch products from Firestore, falling back to mock:", error);
    }
  }

  // Fallback / Mock Mode
  const mockProducts = getMockProducts();
  if (categoryFilter) {
    return mockProducts
      .filter((p) => p.category.toLowerCase() === categoryFilter.toLowerCase())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  return [...mockProducts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

/**
 * Fetch a single product by ID
 */
export async function fetchProductById(id: string): Promise<Product | null> {
  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, "products", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          title: data.title || "",
          price: Number(data.price) || 0,
          description: data.description || "",
          sizes: data.sizes || [],
          category: data.category || "",
          images: data.images || [],
          createdAt: data.createdAt instanceof Timestamp 
            ? data.createdAt.toDate().toISOString()
            : data.createdAt || new Date().toISOString()
        };
      }
    } catch (error) {
      console.error("Failed to fetch product from Firestore:", error);
    }
  }

  // Fallback / Mock Mode
  const mockProducts = getMockProducts();
  const product = mockProducts.find((p) => p.id === id);
  return product || null;
}

const cloudinaryCloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const cloudinaryUploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

const isCloudinaryConfigured = !!(
  cloudinaryCloudName && cloudinaryCloudName !== "YOUR_CLOUDINARY_CLOUD_NAME" &&
  cloudinaryUploadPreset && cloudinaryUploadPreset !== "YOUR_CLOUDINARY_UPLOAD_PRESET"
);

/**
 * Add a new product to the database (Firestore + Cloudinary or local Base64 mock)
 */
export async function addProduct(
  productData: Omit<Product, "id" | "images" | "createdAt">,
  images: File[]
): Promise<Product> {
  const newId = `product-${Date.now()}`;
  const uploadedUrls: string[] = [];
  const createdAtStr = new Date().toISOString();

  if (isFirebaseConfigured && db && isCloudinaryConfigured) {
    try {
      // 1. Upload files to Cloudinary via POST request
      for (let i = 0; i < images.length; i++) {
        const file = images[i];
        
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", cloudinaryUploadPreset!);
        formData.append("folder", "mounika_boutique");

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudinaryCloudName}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error?.message || "Cloudinary upload failed");
        }

        const resData = await response.json();
        uploadedUrls.push(resData.secure_url);
      }

      // If no images uploaded but strings are provided somehow, or as absolute fallbacks
      if (uploadedUrls.length === 0) {
        uploadedUrls.push("https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200");
      }

      // 2. Save document to Firestore
      const docRef = await addDoc(collection(db, "products"), {
        ...productData,
        images: uploadedUrls,
        createdAt: Timestamp.now()
      });

      return {
        id: docRef.id,
        ...productData,
        images: uploadedUrls,
        createdAt: createdAtStr
      };
    } catch (error) {
      console.error("Cloudinary + Firestore product addition failed, running mock insert fallback:", error);
    }
  }

  // Fallback / Mock Mode (Converts images to Base64 strings)
  for (let i = 0; i < images.length; i++) {
    const file = images[i];
    const base64Url = await fileToBase64(file);
    uploadedUrls.push(base64Url);
  }

  if (uploadedUrls.length === 0) {
    uploadedUrls.push("https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200");
  }

  const newProduct: Product = {
    id: newId,
    ...productData,
    images: uploadedUrls,
    createdAt: createdAtStr
  };

  const currentProducts = getMockProducts();
  currentProducts.push(newProduct);
  saveMockProducts(currentProducts);

  // Trigger local storage event to update other windows
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("storage"));
  }

  return newProduct;
}

// Convert File to Base64 string for offline storage
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}

/* ============================================================================
   2. AUTH SERVICE API
   ============================================================================ */

/**
 * Handle admin user login
 */
export async function loginAdmin(email: string, password: string): Promise<any> {
  if (isFirebaseConfigured && auth) {
    try {
      const credentials = await signInWithEmailAndPassword(auth, email, password);
      return credentials.user;
    } catch (error) {
      console.error("Firebase auth login failed:", error);
      throw error;
    }
  }

  // Fallback / Mock Mode
  if (email === "admin@mounika.com" && password === "admin123") {
    const mockUser = {
      email,
      uid: "mock-admin-uid-12345",
      displayName: "Administrator"
    };
    if (typeof window !== "undefined") {
      localStorage.setItem("boutique_admin_session", JSON.stringify(mockUser));
      // Notify active listeners
      window.dispatchEvent(new Event("auth_change"));
    }
    return mockUser;
  } else {
    throw new Error("Invalid admin credentials. Use admin@mounika.com / admin123");
  }
}

/**
 * Handle admin log out
 */
export async function logoutAdmin(): Promise<void> {
  if (isFirebaseConfigured && auth) {
    try {
      await signOut(auth);
      return;
    } catch (error) {
      console.error("Firebase auth logout failed:", error);
    }
  }

  // Fallback / Mock Mode
  if (typeof window !== "undefined") {
    localStorage.removeItem("boutique_admin_session");
    window.dispatchEvent(new Event("auth_change"));
  }
}

/**
 * Subscribe to Admin Session updates
 */
export function subscribeToAuth(callback: (user: any | null) => void): () => void {
  if (isFirebaseConfigured && auth) {
    return onAuthStateChanged(auth, callback);
  }

  // Fallback / Mock Mode
  const checkSession = () => {
    if (typeof window === "undefined") return;
    const session = localStorage.getItem("boutique_admin_session");
    if (session) {
      try {
        callback(JSON.parse(session));
      } catch {
        callback(null);
      }
    } else {
      callback(null);
    }
  };

  // Initial check
  checkSession();

  // Listen for login/logout trigger events
  if (typeof window !== "undefined") {
    window.addEventListener("auth_change", checkSession);
    window.addEventListener("storage", checkSession);
  }

  return () => {
    if (typeof window !== "undefined") {
      window.removeEventListener("auth_change", checkSession);
      window.removeEventListener("storage", checkSession);
    }
  };
}
