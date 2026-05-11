'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
          <div className="lg:col-span-1">
            <h5 className="text-xl font-bold text-white mb-4">TnT Projukti</h5>
            <p className="text-sm mb-6 leading-relaxed">
              Experience the Power of Technology. We provide complete IT and digital solutions for individuals and businesses in Gazipur, Bangladesh.
            </p>
            <div className="flex space-x-4">
              {/* Social placeholders */}
              <a href="https://www.facebook.com/people/TnT-Projukti/61589170244988/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/tnt-projukti" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-3 text-sm">
              <li><Link href="#home" className="hover:text-orange-400 transition-colors">Home</Link></li>
              <li><Link href="#about" className="hover:text-orange-400 transition-colors">About Us</Link></li>
              <li><Link href="#services" className="hover:text-orange-400 transition-colors">Services</Link></li>
              <li><Link href="#pricing" className="hover:text-orange-400 transition-colors">Pricing</Link></li>
              <li><Link href="#faq" className="hover:text-orange-400 transition-colors">FAQ</Link></li>
              <li><Link href="#contact" className="hover:text-orange-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">Services</h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#services" className="hover:text-orange-400 transition-colors">Web Design & Development</a></li>
              <li><a href="#services" className="hover:text-orange-400 transition-colors">Digital Marketing</a></li>
              <li><a href="#services" className="hover:text-orange-400 transition-colors">Business Digitalization</a></li>
              <li><a href="#services" className="hover:text-orange-400 transition-colors">SEO Optimization</a></li>
              <li><a href="#services" className="hover:text-orange-400 transition-colors">M365 Service</a></li>
              <li><a href="#visa" className="hover:text-orange-400 transition-colors">Visa Processing</a></li>
              <li><a href="#visa" className="hover:text-orange-400 transition-colors">Air Ticketing</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">Contact Info</h5>
            <ul className="space-y-3 text-sm">
              <li>F-214 Ok Tower Underground, Hakkani Housing Society, Joydebpur, Gazipur, Bangladesh, 1700</li>
              <li>
                <div className="flex items-center gap-2">
                  <a href="tel:+8801572177768" className="hover:text-orange-400 transition-colors">+8801572177768</a>
                  <span className="text-slate-600 text-xs">|</span>
                  <a href="https://wa.me/8801572177768" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400 transition-colors text-xs">WhatsApp</a>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-2">
                  <a href="tel:+8801744679227" className="hover:text-orange-400 transition-colors">+8801744679227</a>
                  <span className="text-slate-600 text-xs">|</span>
                  <a href="https://wa.me/8801744679227" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400 transition-colors text-xs">WhatsApp</a>
                </div>
              </li>
              <li><a href="mailto:contact@tntprojukti.com" className="hover:text-orange-400 transition-colors">contact@tntprojukti.com</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {currentYear} TnTProjukti.com. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
