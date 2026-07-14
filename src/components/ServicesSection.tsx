"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Shield, Clock, Zap, Microscope, Award } from "lucide-react";

const services = [
  {
    title: "Cosmetic Dentistry",
    desc: "Veneers, teeth whitening, and complete smile makeovers.",
    icon: <Award className="w-8 h-8 text-primary" />,
  },
  {
    title: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacement solutions.",
    icon: <Shield className="w-8 h-8 text-secondary" />,
  },
  {
    title: "General Dentistry",
    desc: "Comprehensive checkups, cleanings, and preventive care.",
    icon: <Microscope className="w-8 h-8 text-primary" />,
  },
  {
    title: "Emergency Care",
    desc: "24/7 fast relief for toothaches, chips, and dental emergencies.",
    icon: <Zap className="w-8 h-8 text-secondary" />,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block"
          >
            Premium Treatments
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-6"
          >
            World-Class Dental Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Using state-of-the-art American technology to deliver painless, precise, and perfect results every single time.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative bg-white border border-border/50 rounded-3xl p-8 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {srv.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{srv.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{srv.desc}</p>
              
              {/* Bottom Line Indicator */}
              <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-primary to-secondary rounded-t-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us Minimal Row */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-24 glassmorphism bg-slate-900 rounded-[2.5rem] p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl"
        >
          <div className="lg:w-1/2">
            <h3 className="text-3xl font-bold text-white mb-4">Why New Yorkers Choose Us</h3>
            <p className="text-slate-300 mb-6">Experience the difference of a luxury dental spa where your comfort is guaranteed.</p>
            <div className="space-y-3">
              {['Painless Laser Dentistry', 'Zero Wait Time Policy', 'Harvard Trained Doctors'].map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-200">
                  <CheckCircle2 className="text-secondary w-5 h-5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-5/12 w-full h-64 rounded-2xl overflow-hidden relative">
            <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1000&auto=format&fit=crop" alt="Clinic Tech" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
