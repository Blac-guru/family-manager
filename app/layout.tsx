import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ConditionalSiteHeader from "@/components/conditional-site-header";
import SiteFooter from "@/components/site-footer";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Family Management System",
  description:
    "Organize family members, preserve lineage, and manage branches securely.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <div className="water-depth" />

        <ConditionalSiteHeader />

        <main className="pt-0">{children}</main>

        <SiteFooter />
      </body>
    </html>
  );
}
