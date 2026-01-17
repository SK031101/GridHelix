import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google"; // Using Inter as base, and Mono
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Graviton Dynamics",
  description: "The future of propulsion and energy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${ibmPlexMono.variable} antialiased bg-background text-text-body`}
      >
        {children}
      </body>
    </html>
  );
}
