'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
               <Image
                  src="https://picsum.photos/seed/teamwork1/800/600"
                  alt="TnT Projukti Team"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
            </div>
            {/* Design block */}
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-orange-50 rounded-2xl -z-10"></div>
            <div className="absolute -top-8 -right-8 w-48 h-48 bg-red-50 border border-red-100 rounded-full -z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Bridging Technology and Practical Solutions
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              TnT Projukti is a modern IT service provider based in Gazipur, Bangladesh. Founded by two Computer Science graduates, we aim to provide practical, affordable, and high-quality digital solutions for students, individuals, and businesses.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We started with a vision to make technology accessible and impactful. Today, we are proud to offer a diverse range of services, acting as a one-stop digital hub for our community.
            </p>
            
            <div className="mt-10 grid grid-cols-2 gap-6 pt-8 border-t border-gray-100">
              <div>
                <p className="text-4xl font-extrabold text-orange-500">100+</p>
                <p className="text-sm font-medium text-gray-500 mt-1">Projects Delivered</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-orange-500">100+</p>
                <p className="text-sm font-medium text-gray-500 mt-1">Happy Clients</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
