'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone number must be at least 7 digits").regex(/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/, "Invalid phone number format"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [formState, setFormState] = useState({ state: 'idle', message: '' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    }
  });

  const onSubmit = async (data: ContactFormValues) => {
    setFormState({ state: 'submitting', message: '' });
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setFormState({ state: 'success', message: 'Thank you! Your message has been sent. Check your email for a confirmation.' });
      reset();
      
      setTimeout(() => {
        setFormState({ state: 'idle', message: '' });
      }, 5000);
    } catch (error) {
      setFormState({ state: 'error', message: 'Failed to send your message. Please try again later.' });
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/techmap/1920/1080')] opacity-5 bg-cover bg-center mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-orange-400 font-semibold tracking-wide uppercase text-sm mb-3">Get in Touch</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Visit our office Today or contact us online</h3>
          <p className="text-lg text-slate-400">
            We are here to help. Reach out for any inquiries, technical support, or to kickstart your next project.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 bg-slate-800/50 rounded-3xl overflow-hidden border border-slate-700 backdrop-blur-sm shadow-2xl">
          
          {/* Contact Info & Map */}
          <div className="p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-slate-700">
            <h4 className="text-2xl font-bold mb-8">Contact Information</h4>
            
            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center border border-orange-500/20">
                  <MapPin className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-slate-200 mb-1">Our Location</h5>
                  <p className="text-slate-400">F-214 Ok Tower Underground, Hakkani Housing Society,<br/>Joydebpur, Gazipur, Bangladesh, 1700</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20">
                  <Phone className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-slate-200 mb-1">Phone & WhatsApp</h5>
                  <div className="text-slate-400 flex flex-col space-y-1.5">
                    <div className="flex items-center gap-2">
                      <a href="tel:+8801572177768" className="hover:text-orange-400 transition-colors">+8801572177768</a>
                      <span className="text-slate-600 text-sm">|</span>
                      <a href="https://wa.me/8801572177768" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400 transition-colors text-sm">WhatsApp</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <a href="tel:+8801744679227" className="hover:text-orange-400 transition-colors">+8801744679227</a>
                      <span className="text-slate-600 text-sm">|</span>
                      <a href="https://wa.me/8801744679227" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400 transition-colors text-sm">WhatsApp</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-pink-500/10 rounded-full flex items-center justify-center border border-pink-500/20">
                  <Mail className="w-6 h-6 text-pink-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-slate-200 mb-1">Email</h5>
                  <a href="mailto:contact@tntprojukti.com" className="text-slate-400 hover:text-orange-400 transition-colors">contact@tntprojukti.com</a>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center border border-yellow-500/20">
                  <Clock className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-slate-200 mb-1">Business Hours</h5>
                  <p className="text-slate-400">Saturday - Thursday<br/>9:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>

            {/* Google Map Embed Placeholder using an iframe */}
            <div className="w-full h-48 bg-slate-700 rounded-xl overflow-hidden relative">
               <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3642.585501861073!2d90.3957279!3d23.9927641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755db56cdfd5967%3A0xe2436d4bcba1e5bd!2sJoydebpur%2C%20Gazipur!5e0!3m2!1sen!2sbd!4v1714841234567!5m2!1sen!2sbd" 
                  className="absolute inset-0 w-full h-full border-0" 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="TnT Projukti Location Map"
                ></iframe>
            </div>

          </div>

          {/* Contact Form */}
          <div className="p-8 md:p-12">
            <h4 className="text-2xl font-bold mb-8">Send us a Message</h4>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className={`w-full bg-slate-900 border ${errors.name ? 'border-red-500' : 'border-slate-700'} rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow`}
                    placeholder="John Doe"
                    {...register("name")}
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className={`w-full bg-slate-900 border ${errors.email ? 'border-red-500' : 'border-slate-700'} rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow`}
                    placeholder="john@example.com"
                    {...register("email")}
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                </div>
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className={`w-full bg-slate-900 border ${errors.phone ? 'border-red-500' : 'border-slate-700'} rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow`}
                  placeholder="+880 1..."
                  {...register("phone")}
                />
                {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-400 mb-2">Service / Subject</label>
                <select 
                  id="subject" 
                  className={`w-full bg-slate-900 border ${errors.subject ? 'border-red-500' : 'border-slate-700'} rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow appearance-none`}
                  {...register("subject")}
                >
                  <option value="" disabled>Select a service</option>
                  <option value="Web Design & Development">Web Design & Development</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Visa Processing">Visa Processing</option>
                  <option value="IT Setup & Support">IT Setup & Support</option>
                  <option value="Other / General Inquiry">Other / General Inquiry</option>
                </select>
                {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  className={`w-full bg-slate-900 border ${errors.message ? 'border-red-500' : 'border-slate-700'} rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow resize-none`}
                  placeholder="How can we help you?"
                  {...register("message")}
                ></textarea>
                {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
              </div>

              <button 
                type="submit"
                disabled={isSubmitting || formState.state === 'submitting'}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isSubmitting || formState.state === 'submitting' ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : 'Send Message'}
              </button>
              
              {formState.state === 'success' && (
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm text-center">
                  {formState.message}
                </div>
              )}
              {formState.state === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
                  {formState.message}
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
