import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import Institutions from "@/components/home/Institutions";
import About from "@/components/home/About";
import Features from "@/components/home/Features";
import AISection from "@/components/home/AISection";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";
import Footer from "@/components/home/Footer";
import BackToTop from "@/components/home/BackToTop";
import AIAssistant from "@/components/ai/AIAssistant";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Institutions />
      <About />
      <Features />
      <AISection />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
      <BackToTop />
      <AIAssistant />
    </>
  );
}