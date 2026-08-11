import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AuthProvider } from "@/components/auth/auth-provider";
import { defaultKeywords, siteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.companyName,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: defaultKeywords,
  category: "Industrial Engineering",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.companyName,
    description: siteConfig.description,
    url: siteUrl,
    siteName: siteConfig.shortName,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/hero-workshop.jpg",
        width: 1200,
        height: 630,
        alt: "HBS Steel Solutions workshop laser cutting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.companyName,
    description: siteConfig.description,
    images: ["/images/hero-workshop.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: siteConfig.companyName,
    alternateName: "Hani Black Smith Workshop",
    url: siteUrl,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    image: `${siteUrl}/images/hero-workshop.jpg`,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Al Qozain",
      addressCountry: "SA",
    },
    areaServed: {
      "@type": "Country",
      name: "Saudi Arabia",
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <Script
          id="organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-steel-900"
        >
          Skip to main content
        </a>
        <div className="flex min-h-screen flex-col">
          <AuthProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </AuthProvider>
        </div>
      </body>
    </html>
  );
}
