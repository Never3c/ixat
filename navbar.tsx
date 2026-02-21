import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Car className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-foreground">
            Taxi<span className="text-primary">Sverige</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">Hem</Link>
          <Link to="/boka" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">Boka resa</Link>
          <a href="#funktioner" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">Funktioner</a>
          <a href="#forare" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">Bli förare</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-muted-foreground">Logga in</Button>
          <Link to="/boka"><Button size="sm">Boka nu</Button></Link>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground">
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <Link to="/" className="text-foreground py-2" onClick={() => setIsOpen(false)}>Hem</Link>
              <Link to="/boka" className="text-foreground py-2" onClick={() => setIsOpen(false)}>Boka resa</Link>
              <a href="#funktioner" className="text-foreground py-2" onClick={() => setIsOpen(false)}>Funktioner</a>
              <a href="#forare" className="text-foreground py-2" onClick={() => setIsOpen(false)}>Bli förare</a>
              <Link to="/boka" onClick={() => setIsOpen(false)}><Button className="w-full">Boka nu</Button></Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
