import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nikhillibrary.com"),
  title: "Nikhil Library | Modern Library Management System for Smarter Operations",
  description:
    "Nikhil Library is a modern library management system that helps schools, colleges, institutions, and public libraries streamline book inventory management, borrowing, reservations, member records, reporting, and fine calculation.",
  keywords: [
    "library management system",
    "online library software",
    "book inventory management",
    "library automation",
    "book borrowing system",
    "user record management",
    "fine calculation system",
    "digital library operations",
  ],
  openGraph: {
    title: "Nikhil Library | Modern Library Management System",
    description:
      "Modernize library operations with a dark, premium library management platform for inventory, borrowing, reservations, member records, analytics, and automated fine calculation.",
    url: "https://nikhillibrary.com",
    siteName: "Nikhil Library",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nikhil Library dashboard preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Library | Modern Library Management System",
    description:
      "Library automation software for book search, borrowing, reservations, inventory tracking, user records, and accurate fine calculation.",
    images: ["/twitter-image"],
  },
  icons: {
    icon: "/Logo.jpg",
    shortcut: "/Logo.jpg",
    apple: "/Logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
