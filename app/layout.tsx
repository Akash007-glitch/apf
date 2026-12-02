import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bebasNeue = localFont({
  src: "./fonts/BebasNeue-Regular.ttf",
  weight: "400",
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title:
    "Ajay Poultry farm — Coming Soon | Farm-Fresh Organic Produce, Seafood & Meats",
  description:
    "Ajay Poultry farm — Specialised supply of farm-fresh organic fruits, vegetables, fish, chicken, mutton, and other perishable items. Coming soon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bebasNeue.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col text-foreground selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}
