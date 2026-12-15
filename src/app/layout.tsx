import React from "react";
import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profileData } from "@/data/profile";
import { MotionProvider } from "@/context/MotionContext";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-instrument-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(profileData.seo.siteUrl),
  title: {
    default: profileData.seo.title,
    template: `%s`,
  },
  description: profileData.seo.description,
  applicationName: "Bernardo Campos Portfolio",
  authors: [{ name: profileData.fullName }],
  creator: profileData.fullName,
  keywords: [
    "Bernardo Campos",
    "Bernardo Etzael Campos Aguirre",
    "Full Stack Developer",
    "AI Integration",
    "MCP",
    "Model Context Protocol",
    "Cybersecurity",
    "React",
    "Next.js",
    "NestJS",
    "TypeScript",
    ".NET",
    "Guadalajara",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: profileData.seo.siteUrl,
    siteName: profileData.shortName,
    title: profileData.seo.title,
    description: profileData.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: profileData.seo.title,
    description: profileData.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-canvas text-ink antialiased">
        <MotionProvider>
          <ScrollProgress />
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
