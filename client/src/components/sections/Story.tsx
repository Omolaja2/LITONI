import { motion } from "framer-motion";
import storyImg from "@assets/generated_images/product_shot_of_a_full_streetwear_outfit.png";

export default function Story() {
  return (
    <section id="story" className="py-24 bg-secondary/20 border-y border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] overflow-hidden border border-border/50">
              <img 
                src={storyImg} 
                alt="Our Story" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 backdrop-blur-md border border-primary/50 hidden md:block" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-white/10 hidden md:block" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-6 leading-none">
              Built for the <span className="text-primary">Streets</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              LITONI WEAR wasn't just born from fashion; it was born from the culture. 
              We believe that what you wear is a direct extension of your ambition. 
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our mission is simple: provide premium, luxury-grade streetwear that makes 
              you feel unstoppable. Every stitch, every fabric, and every cut is 
              designed with one goal in mind—to make sure your fit is always lit.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-3xl font-display font-bold text-primary">100%</h3>
                <p className="text-sm uppercase tracking-wider text-muted-foreground">Premium Quality</p>
              </div>
              <div>
                <h3 className="text-3xl font-display font-bold text-primary">Est. 2024</h3>
                <p className="text-sm uppercase tracking-wider text-muted-foreground">Lagos, Nigeria</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
