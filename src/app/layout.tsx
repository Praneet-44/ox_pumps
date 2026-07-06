import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import SiteLayout from "@/components/layout/SiteLayout";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://oxpumps.com"),
  title: {
    default: "OX Pumps | ISO 9001 Certified Water Pump Manufacturer India",
    template: "%s | OX Pumps",
  },
  description:
    "OX Pumps - Leading ISO 9001:2008 certified manufacturer of domestic, agricultural, and industrial water pumps in Coimbatore, India. Self priming, centrifugal, submersible & jet pumps.",
  keywords: [
    "water pumps",
    "OX Pumps",
    "submersible pumps",
    "centrifugal pumps",
    "self priming pumps",
    "borewell pumps",
    "agricultural pumps",
    "Coimbatore",
    "India",
    "ISO certified",
  ],
  authors: [{ name: "OX Pumps" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "OX Pumps",
    title: "OX Pumps | Reliable Pumps For Every Need",
    description:
      "Leading manufacturer of domestic, agricultural and industrial water pumps. ISO 9001:2008 certified.",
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
    <html lang="en" className={`${inter.variable} ${montserrat.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <SiteLayout>{children}</SiteLayout>
        <Analytics />
      </body>
    </html>
  );
}
