import Hero from "@/components/sections/Hero";
import ScrollStory from "@/components/sections/ScrollStory";
import Services from "@/components/sections/Services";

import Portfolio from "@/components/sections/Portfolio";
import WhyChooseMe from "@/components/sections/WhyChooseMe";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-black/10 dark:selection:bg-white/10">
      <Hero />
      <ScrollStory />
      <Services />
      <Portfolio />

      <WhyChooseMe />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
