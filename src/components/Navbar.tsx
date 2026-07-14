"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Calendar, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glassmorphism py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-xl shadow-lg">
            D
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">
            Lumina<span className="text-primary">Dental</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Services</a>
          <a href="#doctors" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Our Doctors</a>
          <a href="#gallery" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Before & After</a>
          <a href="#reviews" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Reviews</a>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Phone size={16} className="text-primary" />
            <span>(800) 123-4567</span>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30 rounded-full px-6">
            <Calendar size={16} className="mr-2" />
            Book Now
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-background border-b shadow-xl px-4 py-6 flex flex-col gap-4"
        >
          <a href="#services" className="text-base font-medium py-2 border-b">Services</a>
          <a href="#doctors" className="text-base font-medium py-2 border-b">Our Doctors</a>
          <a href="#gallery" className="text-base font-medium py-2 border-b">Before & After</a>
          <Button className="w-full mt-4 bg-primary text-white rounded-full">
            Book Appointment
          </Button>
        </motion.div>
      )}
    </motion.header>
  );
}
