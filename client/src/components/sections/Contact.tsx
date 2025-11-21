import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent!",
      description: "We'll get back to you shortly.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 bg-secondary/10 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-50 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase mb-4">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground">Ready to upgrade your wardrobe? Reach out.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary shrink-0 rounded-none border border-primary/20">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold uppercase mb-2">Phone</h3>
                <p className="text-muted-foreground text-lg">08103429150</p>
                <p className="text-sm text-muted-foreground mt-1">Available Mon-Sat, 9am - 6pm</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary shrink-0 rounded-none border border-primary/20">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold uppercase mb-2">Email</h3>
                <p className="text-muted-foreground text-lg">sales@litoniwear.com</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary shrink-0 rounded-none border border-primary/20">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold uppercase mb-2">Location</h3>
                <p className="text-muted-foreground text-lg">Lagos, Nigeria</p>
                <p className="text-sm text-muted-foreground mt-1">Nationwide Delivery Available</p>
              </div>
            </div>

            <div className="p-8 bg-primary/5 border border-primary/20 mt-8">
              <h3 className="text-2xl font-display font-bold uppercase mb-4">Ready to Order?</h3>
              <p className="text-muted-foreground mb-6">
                Call us directly or send a message to place your custom order. We handle deliveries nationwide.
              </p>
              <Button size="lg" className="w-full font-display uppercase tracking-wider rounded-none text-lg">
                Call Now
              </Button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm rounded-none">
              <CardContent className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs tracking-widest">Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" {...field} className="h-12 bg-secondary/50 border-border/50 rounded-none focus:ring-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs tracking-widest">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="your@email.com" {...field} className="h-12 bg-secondary/50 border-border/50 rounded-none focus:ring-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs tracking-widest">Message</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Tell us what you need..." {...field} className="min-h-[150px] bg-secondary/50 border-border/50 rounded-none focus:ring-primary resize-none" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full h-12 font-display uppercase tracking-wider text-lg rounded-none">
                      Send Message
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
