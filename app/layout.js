import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "HORIZONX | Luxury Footwear Showcase",
  description: "Experience the fusion of futuristic digital-age silhouettes and timeless artisanal craftsmanship. Exclusive, curated luxury footwear for the modern visionary.",
  keywords: "luxury shoes, designer footwear, bespoke wedding sandals, modern ladies belly shoes, high-end heels, premium party wear, cyber atelier",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} dark scroll-smooth`}
    >
      <head>
        {/* Load Material Symbols Outlined stylesheet */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-primary-container text-on-surface antialiased font-body min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
