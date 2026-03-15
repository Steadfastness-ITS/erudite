import HeroSection from "@/components/HeroSection";
import Partners from "@/components/Partners";
import Services from "@/components/Services";
import Blogs from "@/components/Blogs";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <Partners />
      <Services />
      <Blogs />
      <Testimonials />
      <Footer />
    </main>
  );
}