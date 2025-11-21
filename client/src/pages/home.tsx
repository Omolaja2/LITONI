import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Collection from "@/components/sections/Collection";
import Story from "@/components/sections/Story";
import Features from "@/components/sections/Features";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <Collection />
        <Story />
        <Features />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
