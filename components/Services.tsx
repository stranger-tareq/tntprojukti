'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { 
  Code, 
  Megaphone, 
  Cpu, 
  PenTool, 
  Server, 
  Cloud,
  Search
} from 'lucide-react';

const services = [
  {
    icon: Code,
    iconColor: "text-orange-400",
    title: "Web Design & Development",
    description: "We create modern, fast, and responsive websites for businesses and individuals.",
    bgImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: Megaphone,
    iconColor: "text-red-500",
    title: "Digital Marketing",
    description: "Grow your business with social media marketing, Facebook ads, and lead generation strategies.",
    bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: Search,
    iconColor: "text-emerald-500",
    title: "SEO (Search Engine Optimization)",
    description: "Boost Your Visibility & Drive Organic Traffic. Dominate search engine rankings with our data-driven SEO strategies. We combine technical expertise, in-depth keyword research, and high-quality content creation to improve your search visibility, drive targeted traffic, and increase conversions.",
    bgImage: "https://images.unsplash.com/photo-1572177191856-3cde618dee1f?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: Cpu,
    iconColor: "text-indigo-500",
    title: "Business Digitalization & AI",
    description: "Automate your business processes and improve efficiency using smart digital solutions.",
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: PenTool,
    iconColor: "text-pink-500",
    title: "Branding & Graphic Design",
    description: "Professional logo, banner, and social media designs to build your brand identity.",
    bgImage: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: Server,
    iconColor: "text-teal-500",
    title: "Office IT Infrastructure & Support",
    description: "Complete office setup including networking, system configuration, and technical support.",
    bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: Cloud,
    iconColor: "text-blue-500",
    title: "Microsoft 365 Setup & Management",
    description: "Setting up tenant, users, groups, and domains. Configuration of productivity tools (Word, Excel, PowerPoint, Outlook), OneDrive cloud storage, and robust security features.",
    bgImage: "https://images.unsplash.com/photo-1617042375876-a13e36732a04?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3">Our Core Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Complete IT & Digital Solutions</h3>
          <p className="text-lg text-gray-600">
            We provide a wide range of services to help your business thrive in the digital landscape.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover="hover"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } },
                hover: {}
              }}
              className="relative overflow-hidden rounded-2xl p-8 border border-slate-200 hover:border-orange-400 hover:shadow-2xl transition-all duration-300 group flex flex-col min-h-[320px]"
            >
              <div className="absolute inset-0 z-0">
                <Image
                  src={service.bgImage}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-gray-900/50 opacity-90 transition-opacity duration-300"></div>
              </div>
              
              <div className="relative z-10 flex flex-col h-full">
                <motion.div 
                  variants={{
                    hidden: { scale: 0, opacity: 0, rotate: -45 },
                    visible: { scale: 1, opacity: 1, rotate: 0, transition: { type: "spring", stiffness: 200, damping: 12, delay: index * 0.1 + 0.2 } },
                    hover: { scale: 1.1, rotate: [0, -10, 10, -10, 0], transition: { duration: 0.5 } }
                  }}
                  className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300"
                >
                  <service.icon className={`w-8 h-8 ${service.iconColor} group-hover:text-white transition-colors duration-300`} />
                </motion.div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">{service.title}</h4>
                <p className="text-gray-300 leading-relaxed text-sm flex-grow group-hover:text-gray-100 transition-colors">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
