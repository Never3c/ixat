import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  "Flexibla arbetstider",
  "Intäktsöversikt i realtid",
  "Snabb utbetalning",
  "Navigation inbyggd",
  "Support dygnet runt",
];

const DriverSection = () => {
  return (
    <section id="forare" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Förarapp</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-6">
              Kör med <span className="text-gradient-gold">TaxiSverige</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Registrera dig som förare och börja tjäna pengar direkt. Full kontroll över din tid och dina intäkter.
            </p>
            <div className="space-y-4 mb-8">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-secondary-foreground">{benefit}</span>
                </div>
              ))}
            </div>
            <Button size="lg" className="shadow-gold font
