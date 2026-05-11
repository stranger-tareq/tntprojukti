'use client';

import { motion } from 'motion/react';
import { CheckCircle2, Award, ShieldCheck, ThumbsUp } from 'lucide-react';
import Image from 'next/image';

const reasons = [
  "Affordable Pricing",
  "Fast & Reliable Service",
  "One-Stop IT & Digital Solution",
  "Local Support with Global Capability",
  "Professional Experience"
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-gradient-to-br from-orange-600 to-red-600 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-red-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-orange-100 font-semibold tracking-wide uppercase text-sm mb-3">The TnT Difference</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Why Choose <br /> TnT Projukti
            </h3>
            <p className="text-orange-50 text-lg mb-10 max-w-lg">
              We focus on delivering high-quality, practical solutions tailored to your specific needs. Our commitment to excellence ensures your success.
            </p>

            <ul className="space-y-4 mb-10">
              {reasons.map((reason, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="flex items-center gap-3 text-lg font-medium"
                >
                  <CheckCircle2 className="w-6 h-6 text-yellow-300" />
                  {reason}
                </motion.li>
              ))}
            </ul>

            <motion.div 
              className="flex flex-wrap gap-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-3 border border-white/20 backdrop-blur-sm shadow-sm hover:bg-white/20 transition-colors">
                <ShieldCheck className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span className="text-sm font-semibold tracking-wide">ISO Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-3 border border-white/20 backdrop-blur-sm shadow-sm hover:bg-white/20 transition-colors">
                <Award className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span className="text-sm font-semibold tracking-wide">Award-Winning Service</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-3 border border-white/20 backdrop-blur-sm shadow-sm hover:bg-white/20 transition-colors">
                <ThumbsUp className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <span className="text-sm font-semibold tracking-wide">100% Satisfaction</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-video lg:aspect-square shadow-2xl border border-white/10">
              <Image
                src="https://picsum.photos/seed/office1/800/800"
                alt="Our professional team"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-orange-900/20"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
