import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Classic Cinema",
  description: "A curated collection of timeless films from around the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
