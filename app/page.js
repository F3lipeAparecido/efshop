import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import BrandsStrip from "@/components/site/BrandsStrip";
import About from "@/components/site/About";
import StatsBanner from "@/components/site/StatsBanner";
import Categories from "@/components/site/Categories";
import FeaturedProducts from "@/components/site/FeaturedProducts";
import HowToBuy from "@/components/site/HowToBuy";
import Differentials from "@/components/site/Differentials";
import Testimonials from "@/components/site/Testimonials";
import Faq from "@/components/site/Faq";
import Contact from "@/components/site/Contact";
import FinalCta from "@/components/site/FinalCta";
import Footer from "@/components/site/Footer";
import WhatsAppFloatingButton from "@/components/site/WhatsAppFloatingButton";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BrandsStrip />
        <About />
        <StatsBanner />
        <Categories />
        <FeaturedProducts />
        <HowToBuy />
        <Differentials />
        <Testimonials />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
