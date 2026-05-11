'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    quote: "Very fast service, highly recommended. They handled my technical issues professionally and saved my business from downtime.",
    name: "Ahmed Raza",
    role: "Local Business Owner",
    avatar: "https://picsum.photos/seed/user1/100/100"
  },
  {
    quote: "The best IT support in Gazipur. TnT Projukti built exactly what I needed for my new venture with transparent pricing.",
    name: "Fatima Begum",
    role: "Startup Founder",
    avatar: "https://picsum.photos/seed/user2/100/100"
  },
  {
    quote: "Processed my China Student Visa flawlessly. Their guidance was end-to-end and gave me so much peace of mind.",
    name: "Tariqul Islam",
    role: "Student",
    avatar: "https://picsum.photos/seed/user3/100/100"
  },
  {
    quote: "Exceptional web development service! They delivered a stunning website that perfectly represents our brand.",
    name: "Sarah Hussain",
    role: "E-commerce Manager",
    avatar: "https://picsum.photos/seed/user4/100/100"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = testimonials.length - 1;
      if (nextIndex >= testimonials.length) nextIndex = 0;
      return nextIndex;
    });
  };

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h3>
        </div>

        <div className="relative min-h-[450px] md:min-h-[350px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);

                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className="absolute w-full max-w-2xl mx-auto bg-slate-50 rounded-2xl p-8 md:p-12 border border-slate-100 shadow-sm"
            >
              <div className="flex text-yellow-400 mb-6 justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 relative z-10 text-center text-lg md:text-xl leading-relaxed">
                &quot;{testimonials[currentIndex].quote}&quot;
              </p>
              <div className="flex items-center gap-4 justify-center">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image 
                    src={testimonials[currentIndex].avatar} 
                    alt={testimonials[currentIndex].name} 
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-left">
                  <h5 className="font-bold text-gray-900">{testimonials[currentIndex].name}</h5>
                  <p className="text-sm text-gray-500">{testimonials[currentIndex].role}</p>
                </div>
              </div>
              
              <div className="absolute top-4 right-8 text-8xl text-orange-100 font-serif opacity-50 select-none">&quot;</div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls */}
        <div className="flex justify-center items-center mt-8 gap-6">
          <button
            onClick={() => paginate(-1)}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-gray-600 hover:bg-orange-500 hover:text-white transition-colors focus:outline-none"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-orange-500' : 'bg-slate-200 hover:bg-slate-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-gray-600 hover:bg-orange-500 hover:text-white transition-colors focus:outline-none"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
