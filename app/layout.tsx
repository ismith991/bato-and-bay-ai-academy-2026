import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: {
    default: "Bato and Bay AI Academy | Learn Practical AI Skills 2026",
    template: "%s | Bato and Bay AI Academy",
  },
  description: "The road from Nepal to AI mastery starts here. Learn practical AI skills — Python, Machine Learning, Computer Vision, AI Agents, and full-stack deployment. Founded by Shreet Thakurathi and Ismith Tiwari, registered in Canada.",
  keywords: ["AI Academy", "AI Skills", "OpenClaw", "Ollama", "Machine Learning", "AI Agents", "Nepal", "Canada", "Bootcamp"],
  authors: [{ name: "Shreet Thakurathi & Ismith Tiwari" }],
  openGraph: {
    title: "Bato and Bay AI Academy – Learn Practical AI Skills 2026",
    description: "Connecting the Bato of Nepal to the Bay of Global Opportunities",
    type: "website",
    locale: "en_US",
    siteName: "Bato and Bay AI Academy",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-space-black text-white min-h-screen">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
