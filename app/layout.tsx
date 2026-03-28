import type { Metadata } from "next";
import { Bebas_Neue, Libre_Caslon_Text } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/SEO/JsonLd";

const bebasNeue = Bebas_Neue({
  variable: "--font-heading-var",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const libreCaslon = Libre_Caslon_Text({
  variable: "--font-body",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const title = "Austin STEM Center | Hands-On STEM Education in Austin, TX";
const description =
  "The Austin STEM Center offers hands-on STEM education, workforce training, and community innovation through field trips, summer camps, pre-apprenticeship programs, and professional development.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.austinstemcenter.org"),
  title,
  description,
  keywords: [
    "STEM education",
    "Austin",
    "robotics",
    "summer camps",
    "field trips",
    "workforce training",
    "makerspace",
  ],
  openGraph: {
    title,
    description,
    url: "https://www.austinstemcenter.org",
    siteName: "Austin STEM Center",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebasNeue.variable} ${libreCaslon.variable} antialiased`}
      >
        <JsonLd />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
