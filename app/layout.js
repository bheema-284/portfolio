import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { seo, site } from "./components/data";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

// Favicon / app icons come from app/favicon.ico, app/icon.png and app/apple-icon.png.
// The share image is public/og-image.jpg, served at a plain, fixed URL (no hash query string)
// because WhatsApp drops link-preview images whose URL it can't handle.
const shareImage = {
  url: `${site.url}/og-image.jpg`,
  secureUrl: `${site.url}/og-image.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `${site.name} – Senior Full-Stack Developer`,
};

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: seo.title, template: `%s | ${site.name}` },
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${site.name} – Portfolio`,
    title: seo.title,
    description: seo.description,
    locale: "en_IN",
    firstName: "Bheema",
    lastName: "Guguloth",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [shareImage],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#08090a" },
  ],
};

// Applies the saved theme before paint so there is no flash. Dark is the default.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t!=='light');}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="noise font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
