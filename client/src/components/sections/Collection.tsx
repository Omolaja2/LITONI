import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import hoodieImg from "@assets/generated_images/product_shot_of_a_premium_hoodie.png";
import sneakerImg from "@assets/generated_images/product_shot_of_streetwear_sneakers.png";
import outfitImg from "@assets/generated_images/product_shot_of_a_full_streetwear_outfit.png";

const categories = [
  { title: "Top Wears", image: hoodieImg },
  { title: "Hoodies", image: hoodieImg },
  { title: "Full Up & Down", image: outfitImg },
  { title: "Shorts", image: outfitImg },
  { title: "Shoes / Canvas", image: sneakerImg },
  { title: "Polo", image: hoodieImg },
  { title: "Nice Tops", image: outfitImg },
  { title: "Shirts & Trousers", image: outfitImg },
];

export default function Collection() {
  return (
    <section id="collection" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase mb-4">
            The <span className="text-primary">Collection</span>
          </h2>
          <div className="h-1 w-20 bg-primary" />
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Curated pieces for the modern street aesthetic. Quality fabrics, perfect cuts, undeniable style.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border-border/50 bg-card/50 rounded-none hover:border-primary/50 transition-colors duration-300">
                <CardContent className="p-0">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img 
                      src={cat.image} 
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black rounded-none font-display tracking-wider">
                        View Details
                      </Button>
                    </div>
                  </div>
                  <div className="p-6 text-center border-t border-border/50">
                    <h3 className="text-xl font-display font-bold uppercase tracking-wide group-hover:text-primary transition-colors">
                      {cat.title}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
