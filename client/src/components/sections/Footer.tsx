export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="text-3xl font-display font-bold tracking-tighter text-white mb-6 block">
              LITONI WEAR
            </a>
            <p className="text-muted-foreground max-w-sm mb-6">
              Premium streetwear for the bold. We don't just sell clothes; we sell confidence. 
              Every fit is lit.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-display font-bold uppercase text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-muted-foreground hover:text-primary transition-colors">Home</a></li>
              <li><a href="#collection" className="text-muted-foreground hover:text-primary transition-colors">Collection</a></li>
              <li><a href="#story" className="text-muted-foreground hover:text-primary transition-colors">Our Story</a></li>
              <li><a href="#features" className="text-muted-foreground hover:text-primary transition-colors">Features</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-bold uppercase text-white mb-6">Connect</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Litoni Wear. All rights reserved.</p>
          <p>Designed with 🔥 for the streets.</p>
        </div>
      </div>
    </footer>
  );
}
