import { motion } from "framer-motion";
import { ShieldCheck, Ruler, Zap, Crown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description: "Crafted with high-grade fabrics that stand the test of time and wear."
  },
  {
    icon: Ruler,
    title: "Perfect Fit",
    description: "Tailored cuts designed to flatter and provide maximum comfort."
  },
  {
    icon: Crown,
    title: "Street-Luxury Vibe",
    description: "The perfect balance between urban edge and sophisticated luxury."
  },
  {
    icon: Zap,
    title: "Confidence Boost",
    description: "Look good, feel better. Our fits are designed to turn heads."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase mb-4">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <p className="text-muted-foreground">The LITONI Standard</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors h-full rounded-none">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-display font-bold uppercase mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
