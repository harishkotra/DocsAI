import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PrivyWrapper } from "@/components/PrivyWrapper";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | DocsAI",
    default: "DocsAI - Production-ready AI Documentation Assistants",
  },
  description: "Turn your llms.txt or documentation URL into a production-ready, hallucination-free AI assistant in 60 seconds. Powered by Agno and local inference.",
  keywords: ["AI assistant", "documentation", "RAG", "llms.txt", "Agno", "knowledge base", "embeddable AI widget", "developer tools"],
  authors: [{ name: "DocsAI Team" }],
  creator: "DocsAI",
  publisher: "DocsAI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "DocsAI - Your Docs, AI Ready In 60 Seconds.",
    description: "Instantly convert your llms.txt into an embeddable, production-ready AI chat widget for your documentation.",
    url: "https://docsai.example.com",
    siteName: "DocsAI",
    images: [
      {
        url: "/og-image.jpg", // Placeholder
        width: 1200,
        height: 630,
        alt: "DocsAI Dashboard and Chat Widget Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DocsAI - Production-ready AI Documentation Assistants",
    description: "Turn your llms.txt into an embeddable AI assistant instantly.",
    creator: "@DocsAITool", // Placeholder
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <PrivyWrapper>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
          </ThemeProvider>
        </PrivyWrapper>
      </body>
    </html>
  );
}
