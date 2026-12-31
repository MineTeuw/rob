import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://robruncheats.xyz";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RobRunCheats - Dominate ROB RUN with our Undetected Cheat",
    template: "%s - RobRunCheats",
  },
  description:
    "RobRunCheats - Your trusted source for a reliable ROB RUN external cheat with aimbot, ESP, visuals and more, at a fair price with instant delivery.",
  keywords:
    "rob run cheats, rob run hacks, rob run cheat, rob run hack, robruncheats, robruncheats.xyz, robrun cheats",
  applicationName: "robruncheats.xyz",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "robruncheats.xyz",
    title: "RobRunCheats - Dominate ROB RUN with our Undetected Cheat",
    description:
      "RobRunCheats - Your trusted source for a reliable ROB RUN external cheat with aimbot, ESP, visuals and more, at a fair price with instant delivery.",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080a0d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" dir="ltr">
      <body className="ipsApp ipsApp_front ipsJS_none ipsClearfix site">
        <CartProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
