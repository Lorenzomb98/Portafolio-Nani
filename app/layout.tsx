import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Nani Studio - Photography Portfolio",
  description:
    "Portfolio website showcasing photography and motion work: stills, motion, and commercial projects.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Nani Studio - Photography Portfolio",
    description:
      "Portfolio website showcasing photography and motion work: stills, motion, and commercial projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${cormorant.variable}`}>
        <NavBar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
