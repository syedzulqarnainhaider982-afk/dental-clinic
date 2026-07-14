"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BookingAndFooter() {
  return (
    <>
      {/* Appointment & Contact */}
      <section className="py-24 bg-background relative" id="book">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-16">
          
          {/* Booking Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-border/50"
          >
            <h2 className="text-3xl font-bold text-foreground mb-2">Request an Appointment</h2>
            <p className="text-muted-foreground mb-8">Our team will contact you within 2 hours to confirm your slot.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Service Needed</label>
                <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none">
                  <option>General Checkup</option>
                  <option>Cosmetic Consultation</option>
                  <option>Dental Implants</option>
                  <option>Emergency</option>
                </select>
              </div>
              <Button className="w-full h-14 text-lg bg-primary hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/25">
                Confirm Request <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-3xl font-bold text-foreground mb-8">Visit Our Clinic</h3>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Location</h4>
                  <p className="text-muted-foreground">123 Madison Avenue, Suite 400<br/>New York, NY 10016</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Phone />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Contact</h4>
                  <p className="text-muted-foreground">(800) 123-4567<br/>hello@luminadental.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Clock />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Hours</h4>
                  <p className="text-muted-foreground">Mon-Fri: 8:00 AM - 7:00 PM<br/>Sat: 9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>

            {/* Premium Embedded Map placeholder */}
            <div className="w-full h-64 rounded-3xl overflow-hidden border border-border/50 shadow-inner grayscale hover:grayscale-0 transition-all duration-500">
              <iframe src="https://www.google.com/maps?q=Madison+Avenue+New+York&output=embed" width="100%" height="100%" style={{border:0}} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 pt-20 pb-10 text-slate-300">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">D</div>
                <span className="text-2xl font-bold text-white tracking-tight">Lumina<span className="text-primary">Dental</span></span>
              </div>
              <p className="text-slate-400 max-w-sm">
                Setting the gold standard for modern dentistry in New York. Luxury care, advanced technology, and painless treatments.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-primary transition-colors">Our Services</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Before & After</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Meet the Team</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Patient Forms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">HIPAA Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">© 2024 Lumina Dental USA. All rights reserved.</p>
            <div className="text-sm text-slate-500">Developed by Musa Tech</div>
          </div>
        </div>
      </footer>
    </>
  );
}
