import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { site } from "./components/data";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.role}`,
  description:
    "Portfolio of Bheemudu Guguloth, a Senior Software Developer (4+ years) specialising in React, Next.js, TypeScript and Node.js. OTT platforms, real-estate CRMs, business platforms and mobile apps.",
  keywords: ["Bheemudu Guguloth", "Full-stack developer", "React developer", "Next.js", "TypeScript", "Node.js", "Frontend developer Hyderabad"],
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: "I build full-stack products for web, mobile & TV.",
    url: site.url,
    siteName: site.name,
    images: [{ url: site.photo }],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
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
