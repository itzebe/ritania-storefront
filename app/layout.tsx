import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Inter_Tight } from "next/font/google";
import { brand } from "@/lib/brand";
import { clothingStore } from "@/lib/jsonld";
import { JsonLd } from "@/components/jsonld";
import "./globals.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: `${brand.nameFull} — ${brand.tagline}`,
    template: `%s · ${brand.nameFull}`,
  },
  description: brand.description,
  applicationName: brand.nameFull,
  keywords: [
    "Nigerian clothing brand",
    "Lagos clothing brand",
    "quiet luxury Nigeria",
    "unisex clothing Lagos",
    "tailored trousers Lagos",
    "linen shirts Nigeria",
    "buy clothes online Nigeria",
    "Naira checkout",
  ],
  authors: [{ name: brand.nameFull, url: brand.url }],
  creator: brand.nameFull,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: brand.url,
    siteName: brand.nameFull,
    title: `${brand.nameFull} — ${brand.tagline}`,
    description: brand.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${brand.nameFull} — ${brand.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.nameFull} — ${brand.tagline}`,
    description: brand.description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/icon.svg" },
  other: { "geo.region": "NG-LA", "geo.placename": brand.city },
};

export const viewport: Viewport = {
  themeColor: "#f6f3ee",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${display.variable} ${sans.variable}`}>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <JsonLd data={clothingStore()} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${brand.url}/#website`,
            url: brand.url,
            name: brand.nameFull,
            publisher: { "@id": `${brand.url}/#store` },
            potentialAction: {
              "@type": "SearchAction",
              target: { "@type": "EntryPoint", urlTemplate: `${brand.url}/shop?q={search_term_string}` },
              "query-input": "required name=search_term_string",
            },
          }}
        />
      </body>
    </html>
  );
}
