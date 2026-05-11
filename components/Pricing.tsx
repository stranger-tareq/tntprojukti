'use client';

import { motion } from 'motion/react';
import { Mail } from 'lucide-react';
import Link from 'next/link';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3">Pricing & Packages</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tailored Solutions for Your Needs</h3>
          <p className="text-lg text-gray-600">
            Every project is unique. We believe in providing value that matches your specific requirements.
          </p>
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="grid md:grid-cols-2">
            <div className="p-10 md:p-12">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Flexible & Custom Pricing</h4>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We understand that cookie-cutter packages don&apos;t work for everyone. Whether you need a simple website, a comprehensive digital marketing campaign, or visa processing support, we offer custom quotes based on your exact needs.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Transparent cost breakdown
                </li>
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  No hidden fees
                </li>
                <li className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Budget-friendly options
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-10 md:p-12 text-white flex flex-col justify-center items-center text-center">
              <h4 className="text-3xl font-bold mb-4">Ready to start?</h4>
              <p className="text-orange-50 mb-8 max-w-xs">
                Contact us today for custom pricing tailored from our wealth of experience.
              </p>
              <Link 
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-orange-600 bg-white hover:bg-gray-50 transition-colors shadow-lg w-full max-w-xs"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get a Quote
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
