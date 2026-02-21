import { MapPin, CreditCard, Star, Shield, Clock, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: MapPin, title: "Realtidskarta", description: "Se tillgängliga bilar nära dig i realtid och följ din resa live." },
  { icon: CreditCard, title: "Swish & Kort", description: "Betala smidigt med Swish, bankkort eller faktura." },
  { icon: Clock, title: "Prisuppskattning", description: "Se priset innan du bokar. Inga dolda avgifter." },
  { icon: Star, title: "Betygssystem", description: "Betygsätt din resa och hjälp oss hålla hög kvalitet." },
  { icon: Shield, title: "BankID-verifiering", description: "Säker inloggning med BankID för både kunder och förare." },
  { icon: Smartphone, title: "Snabb bokning", description: "Boka en taxi med bara några tryck. Klart på sekunder." },
];

const FeaturesSection = () => {
  return (
    <section id="funktioner" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Funktioner</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Allt du behöver i <span className="text-gradient-gold">en app</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Designad för att göra din taxiresa så smidig som möjligt.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 shadow-card"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
