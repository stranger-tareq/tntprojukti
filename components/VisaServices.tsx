'use client';

import { motion } from 'motion/react';
import { Plane, MapPin, GraduationCap } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    icon: <Plane className="w-6 h-6 text-orange-500" />,
    title: "Air Ticketing",
    description: "Domestic and international air ticket booking with best pricing and flexible options.",
    image: "https://picsum.photos/seed/flight/600/400"
  },
  {
    icon: <MapPin className="w-6 h-6 text-green-600" />,
    title: "Tourist Visa Processing",
    description: "We process tourist visas for India, Pakistan, Malaysia, Nepal, and many more countries efficiently.",
    image: "https://picsum.photos/seed/passport/600/400"
  },
  {
    icon: <GraduationCap className="w-6 h-6 text-indigo-600" />,
    title: "China Student Visa Processing",
    description: "Professional assistance for China student visa applications with full, end-to-end guidance.",
    image: "https://picsum.photos/seed/china/600/400"
  }
];

export default function VisaServices() {
  return (
    <section id="visa" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3">Travel Global</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Travel & Visa Processing Services
            </h3>
            <p className="text-lg text-gray-600">
              Beyond IT, TnT Projukti also offers reliable travel and visa processing to ensure your global journey is smooth and hassle-free.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-sm">
                  {feature.icon}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed flex-grow">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decors */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
    </section>
  );
}
