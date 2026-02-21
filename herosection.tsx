import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Shield } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-taxi.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Taxi i Stockholm" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-24">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
              🇸🇪 Sveriges nya taxiapp
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Din resa, <span className="text-gradient-gold">ditt pris</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
              Boka taxi snabbt och enkelt i hela Sverige. Transparent prissättning, säker betalning och realtidsspårning.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link to="/boka"><Button size="lg" className="text-base px-8 py-6 font-semibold shadow-gold">Boka en resa</Button></Link>
            <Button variant="outline" size="lg" className="text-base px-8 py-6 font-semibold border-border">Bli förare</Button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.6 }} className="flex flex-wrap gap-8">
            {[
              { icon: MapPin, text: "Hela Sverige" },
              { icon: Clock, text: "Under 5 min" },
              { icon: Shield, text: "Säker betalning" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-muted-foreground">
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
