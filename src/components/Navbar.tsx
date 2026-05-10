import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  onAuthClick: () => void;
}

export function Navbar({ onAuthClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToServices = () => {
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-border py-3 shadow-sm" : "bg-transparent py-5"
    }`}>
      <div className="container px-4 mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-2xl text-primary">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
            <Zap className="h-6 w-6 fill-current" />
          </div>
          <span className="text-slate-900 dark:text-white">Maxwell gh</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={scrollToServices} className="font-medium hover:text-primary transition-colors cursor-pointer">Services</button>
          <Button onClick={onAuthClick} className="rounded-full px-6">Login / Register</Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-slate-900 border-b border-border overflow-hidden"
          >
            <div className="container px-4 py-8 flex flex-col gap-6">
              <button onClick={scrollToServices} className="text-lg font-medium text-left">Services</button>
              <Button onClick={() => {
                onAuthClick();
                setIsMobileMenuOpen(false);
              }} className="rounded-full h-12">Login / Register</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}