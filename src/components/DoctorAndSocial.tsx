"use client";

import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";

import BeforeAfterSlider from "./BeforeAfterSlider";

const testimonials = [
  { name: "Sarah Jenkins", role: "Model", text: "The veneers look completely natural. The entire process was painless and the luxury feel of the clinic is unmatched in NYC." },
  { name: "Michael T.", role: "CEO", text: "Zero wait times and top-tier professionalism. This is how modern dentistry should be done. Highly recommended." },
  { name: "Emily R.", role: "Patient", text: "I've always had dental anxiety, but Dr. Smith's calm approach and the spa-like environment changed everything for me." },
];

export default function DoctorAndSocial() {
  return (
    <>
      {/* Meet The Doctor */}
      <section id="doctors" className="py-24 bg-slate-50 relative">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1000&q=80" alt="Dr. James Anderson" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-[50px] z-0"></div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-secondary font-bold uppercase tracking-wider text-sm mb-2 block">Head Surgeon</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Dr. James Anderson <br/><span className="text-2xl text-muted-foreground font-normal">DDS, FAGD</span></h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              With over 15 years of experience in cosmetic and implant dentistry, Dr. Anderson brings Beverly Hills level aesthetics right to the heart of the city. He is a proud member of the American Academy of Cosmetic Dentistry.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="text-3xl font-bold text-primary mb-1">15k+</h4>
                <p className="text-sm text-muted-foreground">Successful Surgeries</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-primary mb-1">20+</h4>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section id="gallery" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Transformations</h2>
            <p className="text-muted-foreground">Slide to see the real results of our premium treatments.</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              <BeforeAfterSlider 
                beforeImage="/teeth_1_before.png"
                afterImage="/perfect_teeth.png"
                labelBefore="Before (Stained)"
                labelAfter="After (Veneers)"
              />
              <h3 className="text-xl font-bold text-center">Porcelain Veneers</h3>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-4"
            >
              <BeforeAfterSlider 
                beforeImage="/teeth_2_before.png"
                afterImage="/teeth_2_after.png"
                labelBefore="Before (Discolored)"
                labelAfter="After (Whitening)"
              />
              <h3 className="text-xl font-bold text-center">Premium Teeth Whitening</h3>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 mesh-bg opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Patient Experiences</h2>
            <div className="flex justify-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8"
              >
                <p className="text-lg leading-relaxed mb-6 font-light">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold">{t.name[0]}</div>
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <span className="text-sm text-white/60">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
