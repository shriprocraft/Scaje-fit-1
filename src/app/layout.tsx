import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { SITE_URL } from "@/data/site";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

const title = "SCAJE FIT | Premium Gym & Fitness Centres in Coimbatore";
const description =
  "Discover SCAJE FIT, your fitness destination in Coimbatore. Explore modern gym facilities, strength training, cardio workouts and four convenient fitness locations.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "Gym in Coimbatore", "Best Gym in Coimbatore", "Fitness Centre in Coimbatore", "Fitness Club in Coimbatore",
    "Strength Training in Coimbatore", "Cardio Gym in Coimbatore", "Gym in Keeranatham",
    "Gym in Periyanaickenpalayam", "Gym in Saravanampatti", "Gym in Ganapathy",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_IN", url: "/", siteName: "SCAJE FIT", title, description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "SCAJE FIT gym and fitness centres in Coimbatore" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f7f7f7" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${manrope.variable} antialiased`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
        <Toaster position="top-center" closeButton />
      </body>
    </html>
  );
}
