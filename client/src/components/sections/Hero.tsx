import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/hero_image_of_a_model_in_streetwear.png";

export default function Hero() {
  const scrollToCollection = () => {
    document.querySelector("#collection")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Streetwear Model" 
          className="w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold uppercase leading-[0.9] mb-6">
            Every Fit <br />
            <span className="text-primary">Is Lit</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl font-light">
            Premium luxury streetwear designed for those who command attention. 
            Elevate your confidence and style with our exclusive collection.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              onClick={scrollToCollection}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14 rounded-none font-display uppercase tracking-wider"
            >
              Explore Collection
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={scrollToCollection}
              className="border-white/20 bg-white/5 hover:bg-white/10 text-white text-lg px-8 h-14 rounded-none font-display uppercase tracking-wider backdrop-blur-sm"
            >
              Order Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
