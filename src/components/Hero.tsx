"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Mesh & Elements */}
      <div className="absolute inset-0 mesh-bg opacity-40"></div>
      
      {/* Floating blurred orbs for depth */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px] mix-blend-multiply"></div>
      <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] mix-blend-multiply"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A059]/10 text-[#C5A059] text-sm font-semibold mb-6 border border-[#C5A059]/20 shadow-sm uppercase tracking-widest"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#C5A059] animate-pulse"></span>
            #1 Rated Luxury Dental Spa
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-6 font-serif"
          >
            Exceptional Care for Your <br/>
            <span className="text-gold-gradient italic font-light">Perfect Smile.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl"
          >
            Experience world-class dentistry with advanced technology and painless treatments. Your comfort and confidence are our top priorities.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" className="bg-gold-gradient hover:opacity-90 text-white rounded-none px-8 h-14 text-base shadow-xl shadow-[#C5A059]/20 group uppercase tracking-widest font-semibold border-none">
              Book Appointment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-none px-8 h-14 text-base border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059]/5 uppercase tracking-widest font-semibold">
              Our Services
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[1,2,3,4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-sm font-medium text-foreground mt-0.5">
                <span className="font-bold">5.0</span> (500+ Reviews)
              </p>
            </div>
          </motion.div>
        </div>

        {/* Cinematic Image Hero */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative lg:ml-auto w-full max-w-lg aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/20 border border-white/40"
        >
          <img 
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop" 
            alt="Premium Dental Care" 
            className="w-full h-full object-cover object-center"
          />
          {/* Glass Overlay Card */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
            className="absolute bottom-6 left-6 right-6 glassmorphism rounded-2xl p-4 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Star size={24} fill="currentColor" />
            </div>
            <div>
              <p className="font-bold text-foreground text-sm">Top Rated Doctor 2024</p>
              <p className="text-xs text-muted-foreground">Awarded by US Dental Association</p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
