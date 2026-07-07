import { Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

const footerLinks = {
  Services: [
    { label: 'Strategic Litigation', href: '#services' },
    { label: 'Corporate Advisory', href: '#services' },
    { label: 'Regulatory Compliance', href: '#services' },
    { label: 'Commercial Contracts', href: '#services' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Careers', href: '#contact' },
  ],
  Resources: [
    { label: 'Legal Insights', href: '#' },
    { label: 'Case Studies', href: '#' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
};

export default function Footer() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <footer className="relative bg-navy-950 border-t border-white/5">
      {/* Pre-footer CTA Bar */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-600/10 via-gold-500/5 to-gold-600/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-white font-serif text-xl font-bold">
                Ready to elevate your legal strategy?
              </p>
              <p className="text-navy-300 text-sm">
                Schedule your complimentary consultation today.
              </p>
            </div>
            <a
              href="#contact"
              className="flex-shrink-0 px-8 py-3 text-sm font-semibold text-navy-950 bg-gradient-to-r from-gold-400 to-gold-500 rounded-xl hover:from-gold-300 hover:to-gold-400 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25"
            >
              Book Free Consultation
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Scale className="w-5 h-5 text-navy-950" />
              </div>
              <div>
                <span className="text-sm font-bold tracking-wide text-white block leading-tight">
                  UMPHEME WOLWAZI
                </span>
                <span className="text-[10px] tracking-[0.25em] text-gold-400 uppercase">
                  Legal Consulting
                </span>
              </div>
            </a>
            <p className="text-navy-400 text-sm leading-relaxed mb-6 max-w-xs">
              A boutique legal consulting firm led by Kwazi Dladla. Six years 
              of excellence, unwavering commitment, and proven results — 
              one of the best boutique firms of its kind in South Africa.
            </p>
            <div className="flex gap-3">
              {['LinkedIn', 'Twitter', 'Facebook'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-navy-400 hover:text-gold-400 hover:border-gold-500/30 transition-all text-xs font-bold"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-navy-400 text-sm hover:text-gold-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-navy-500 text-xs">
              © {new Date().getFullYear()} Umpheme Wolwazi Legal Consulting. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-navy-500 text-xs hover:text-navy-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-navy-500 text-xs hover:text-navy-300 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-navy-500 text-xs hover:text-navy-300 transition-colors">
                PAIA Manual
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
