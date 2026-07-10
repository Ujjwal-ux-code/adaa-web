import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import StyleSection from "@/components/home/styles/StyleSection";
import ExploreSection from "@/components/home/explore/ExploreSection";
import WhyAdaaSection from "@/components/home/explore/why-adda/WhyAddaSection";
import Footer from "@/components/common/footer";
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