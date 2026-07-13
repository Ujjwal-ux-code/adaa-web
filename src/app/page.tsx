import Navbar from "@/components/layout/navbar/Navbar";
import Hero from "@/components/home/hero/Hero";
import StyleSection from "@/components/home/styles/StyleSection";
import ExploreSection from "@/components/home/explore/ExploreSection";
import WhyAdaaSection from "@/components/home/why-adaa/WhyAdaaSection";
import Footer from "@/components/layout/footer";
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <StyleSection />
      <ExploreSection />
      <WhyAdaaSection />
      <Footer />
    </>
  );
}