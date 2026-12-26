import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const outfit = localFont({ src: "../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2", weight: "100 900", variable: "--font-outfit", display: "swap" });
const dmSans = localFont({ src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2", weight: "100 1000", variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  title: "AAVEN Living | Contemporary home interiors in Kolkata",
  description: "Explore practical apartment interiors, room ideas and materials from AAVEN Living, a fictional Kolkata design studio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body className={outfit.variable + " " + dmSans.variable}>{children}</body></html>;
}