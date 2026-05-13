import Script from "next/script";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { Owner } from "@/components/owner";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { PullQuote } from "@/components/pull-quote";
import { Testimonials } from "@/components/testimonials";
import { Standards } from "@/components/standards";
import { Faq } from "@/components/faq";
import { Visit } from "@/components/visit";
import { Footer } from "@/components/footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: "Precision Smog & Tune",
  telephone: "(916) 469-9017",
  address: {
    "@type": "PostalAddress",
    streetAddress: "8481 Florin Rd",
    addressLocality: "Sacramento",
    addressRegion: "CA",
    postalCode: "95828",
    addressCountry: "US",
  },
  areaServed: ["South Sacramento","Florin","Parkway","Sacramento County"],
  openingHoursSpecification: [
    { "@type":"OpeningHoursSpecification", dayOfWeek:["Monday","Tuesday","Wednesday","Thursday"], opens:"08:00", closes:"17:00" },
    { "@type":"OpeningHoursSpecification", dayOfWeek:"Friday", opens:"08:00", closes:"16:00" },
  ],
  aggregateRating: { "@type":"AggregateRating", ratingValue: "4.8", reviewCount: "256" },
  sameAs: ["https://www.facebook.com/p/Precision-Smog-Tune-Inc-100054434262885/"],
};

export default function Page() {
  return (
    <>
      <Script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Owner />
        <Services />
        <Process />
        <PullQuote />
        <Testimonials />
        <Standards />
        <Faq />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
