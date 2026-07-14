"use client";

import { motion } from "framer-motion";

const trustItems = [
  { text: "American Dental Association", logo: "ADA" },
  { text: "Top Rated 2024", logo: "⭐⭐⭐⭐⭐" },
  { text: "Invisalign Platinum Provider", logo: "Invisalign" },
  { text: "FDA Approved Tech", logo: "FDA" },
];

export default function TrustBar() {
  return (
    <section className="py-10 border-y border-border/50 bg-white relative z-20">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-sm font-medium text-muted-foreground mb-6 uppercase tracking-wider">
          Trusted by Industry Leaders & 10,000+ Happy Patients
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 lg:gap-24">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-default"
            >
              <div className="font-bold text-xl md:text-2xl text-slate-800 tracking-tighter">
                {item.logo}
              </div>
              <div className="h-6 w-px bg-border hidden md:block"></div>
              <span className="text-sm font-semibold text-slate-600 hidden md:block max-w-[120px] leading-tight">
                {item.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
