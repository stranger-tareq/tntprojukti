'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Do you provide custom IT solutions for small businesses?",
    answer: "Yes, we specialize in tailoring web design, digital marketing, and AI automation to suit the specific needs and budgets of small to medium-sized businesses."
  },
  {
    question: "How long does a typical website project take to complete?",
    answer: "A standard website takes about 2-4 weeks from initial consultation to launch. More complex web applications or e-commerce sites may require additional time."
  },
  {
    question: "What documents are required for a China Student Visa?",
    answer: "Generally, you'll need a valid passport, JW201/JW202 form, admission letter from the university, physical examination record, and passport-sized photos. We provide full, step-by-step guidance on preparing these documents."
  },
  {
    question: "Are there hidden fees in your pricing packages?",
    answer: "Absolutely not. We prioritize transparency. All costs are clearly outlined during our initial consultation and custom quote process before any work begins."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3">FAQ</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
              Frequently Asked Questions
            </h3>
          </motion.div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border border-gray-200 rounded-2xl overflow-hidden bg-slate-50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex justify-between items-center w-full px-6 py-5 text-left focus:outline-none"
              >
                <span className="font-semibold text-gray-900 text-lg pr-4">{faq.question}</span>
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center text-orange-500 shadow-sm border border-gray-100">
                  {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
