import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import { CompareBar } from "@/components/shop/CompareBar";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { CompareProvider } from "@/context/CompareContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ToastProvider } from "@/context/ToastContext";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SalesPopup } from "@/components/ui/SalesPopup";
import {
  SEO,
  buildSiteGraphJsonLd,
  createMetadata,
  getSiteUrl,
} from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  ...createMetadata({
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    absoluteTitle: true,
  }),
  title: {
    default: SEO.defaultTitle,
    template: `%s | ${SEO.siteName}`,
  },
  applicationName: SEO.siteName,
  authors: [{ name: SEO.legalName, url: getSiteUrl() }],
  creator: SEO.siteName,
  publisher: SEO.legalName,
  category: "Fashion",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GH" className={`${cormorant.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <JsonLd data={buildSiteGraphJsonLd()} />
        <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <CompareProvider>
                <CurrencyProvider>
                  <Header />
                  <main id="main-content" className="flex-1">
                    {children}
                  </main>
                  <Footer />
                  <FloatingActions />
                  <CompareBar />
                  <SalesPopup />
                </CurrencyProvider>
              </CompareProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
