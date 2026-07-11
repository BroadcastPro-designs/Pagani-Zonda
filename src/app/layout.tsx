import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pagani Zonda | Italian Automotive Masterpiece",
  description:
    "Discover the Pagani Zonda — a handcrafted Italian hypercar that redefines automotive artistry. Explore the legacy, engineering, and passion behind every curve.",
  keywords: [
    "Pagani",
    "Zonda",
    "hypercar",
    "Italian supercar",
    "Horacio Pagani",
    "automotive art",
  ],
  openGraph: {
    title: "Pagani Zonda | Italian Automotive Masterpiece",
    description:
      "Discover the Pagani Zonda — a handcrafted Italian hypercar that redefines automotive artistry.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Fonts loaded at runtime to avoid build-time fetch issues */}
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
