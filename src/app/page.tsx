import { Branches } from "@/components/Branches";
import { Facilities } from "@/components/Facilities";
import { FeatureCards } from "@/components/FeatureCards";
import { FitnessLifestyle } from "@/components/FitnessLifestyle";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Introduction } from "@/components/Introduction";
import { MembershipEnquiry } from "@/components/MembershipEnquiry";
import { OperatingHours } from "@/components/OperatingHours";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { branches, branchOption } from "@/data/branches";
import { PHONE_HREF, SITE_URL } from "@/data/site";

const openingHours = [
  ["06:00", "13:00"],
  ["16:30", "21:30"],
].map(([opens, closes]) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens,
  closes,
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": branches.map((b) => ({
    "@type": "ExerciseGym",
    "@id": `${SITE_URL}/#${b.id}`,
    name: branchOption(b),
    brand: { "@type": "Brand", name: "SCAJE FIT" },
    url: SITE_URL,
    image: `${SITE_URL}/og.jpg`,
    telephone: PHONE_HREF.replace("tel:", ""),
    address: { "@type": "PostalAddress", addressLocality: b.area, addressRegion: "Tamil Nadu", addressCountry: "IN" },
    openingHoursSpecification: openingHours,
    ...(b.mapUrl && { hasMap: b.mapUrl }),
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Introduction />
        <FeatureCards />
        <Branches />
        <FitnessLifestyle />
        <Facilities />
        <OperatingHours />
        <MembershipEnquiry />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
