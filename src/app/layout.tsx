import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../lib/context/AuthContext";
import { CartProvider } from "../lib/context/CartContext";
import Navbar from "../components/Navbar";
import CartDrawer from "../components/CartDrawer";
import Link from "next/link";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mounika Boutique | Premium Handwoven Indian Ethnic Wear",
  description:
    "Explore Mounika Boutique's exquisite collection of handwoven silk sarees, embroidered kurtas, and custom-tailored festive lehengas. Inspired by tradition, designed for elegance.",
  keywords: "saree, kurta, lehenga, ethnic wear, Banarasi, Kanjeevaram, festive wear, Indian boutique",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-ivory text-forest">
        <AuthProvider>
          <CartProvider>
            {/* Global Navbar */}
            <Navbar />

            {/* Main Content Layout */}
            <main className="flex-grow flex flex-col">{children}</main>

            {/* Sliding Cart Drawer */}
            <CartDrawer />

            {/* Premium Boutique Footer */}
            <footer className="bg-forest text-ivory/85 border-t border-forest-light py-16">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                  {/* Brand Grid Column */}
                  <div className="space-y-4 md:col-span-2">
                    <Link href="/" className="flex flex-col">
                      <span className="font-serif text-3xl tracking-widest font-bold text-ivory">
                        MOUNIKA
                      </span>
                      <span className="text-[10px] tracking-[0.25em] font-sans uppercase -mt-1 text-pistachio">
                        Boutique
                      </span>
                    </Link>
                    <p className="text-sm text-ivory/70 max-w-sm font-sans leading-relaxed">
                      Celebrating the rich heritage of Indian textile craftsmanship. From hand-loomed Banarasi silks to meticulous gotta patti embroideries, we craft silhouettes that feel like a second skin yet shine with luxury.
                    </p>
                  </div>

                  {/* Quick Links Column */}
                  <div className="space-y-3">
                    <h4 className="font-serif text-base font-semibold text-ivory">Quick Links</h4>
                    <ul className="space-y-2 text-sm text-ivory/75 font-sans">
                      <li>
                        <Link href="/" className="hover:text-pistachio transition-colors">
                          Home
                        </Link>
                      </li>
                      <li>
                        <Link href="/?category=Sarees" className="hover:text-pistachio transition-colors">
                          Sarees Collection
                        </Link>
                      </li>
                      <li>
                        <Link href="/?category=Kurtas" className="hover:text-pistachio transition-colors">
                          Embroidered Kurtas
                        </Link>
                      </li>
                      <li>
                        <Link href="/?category=Festive Wear" className="hover:text-pistachio transition-colors">
                          Festive Wear
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Customer Care Column */}
                  <div className="space-y-3">
                    <h4 className="font-serif text-base font-semibold text-ivory">Store Information</h4>
                    <p className="text-sm text-ivory/75 font-sans leading-relaxed">
                      123 Boutique Galleria Road, <br />
                      Jubilee Hills, Hyderabad, India <br />
                      <span className="text-pistachio">Email:</span> contact@mounikaboutique.com <br />
                      <span className="text-pistachio">Phone:</span> +91 98765 43210
                    </p>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/50 font-sans space-y-4 sm:space-y-0">
                  <p>&copy; {new Date().getFullYear()} Mounika Boutique. All rights reserved.</p>
                  <p className="flex space-x-4">
                    <Link href="/admin" className="hover:text-pistachio transition-colors">
                      Admin Panel
                    </Link>
                    <span>&middot;</span>
                    <a href="#" className="hover:text-pistachio transition-colors">
                      Privacy Policy
                    </a>
                  </p>
                </div>
              </div>
            </footer>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
