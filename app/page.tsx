import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Products from "@/components/Products";
import SiteHeader from "@/components/SiteHeader";
import Store from "@/components/Store";
import { localBusinessJsonLd } from "@/lib/jsonld";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <Products />
        <Store />
        <Location />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
