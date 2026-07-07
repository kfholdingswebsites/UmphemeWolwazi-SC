import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Briefcase, User, MessageCircle, Mail } from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Home', href: '#' },
  { icon: Briefcase, label: 'Services', href: '#services' },
  { icon: User, label: 'Kwazi', href: '#attorney' },
  { icon: Mail, label: 'Contact', href: '#contact' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/27796257235', external: true },
];

export default function MobileBottomNav() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['', 'services', 'attorney', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 2;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        if (!sectionIds[i]) {
          if (scrollY < 600) { setActiveIndex(0); break; }
          continue;
        }
        const el = document.getElementById(sectionIds[i]);
        if (el && scrollY >= el.offsetTop) {
          setActiveIndex(i);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 lg:hidden pb-[env(safe-area-inset-bottom)]"
        >
          {/* Liquid glass bar */}
          <div className="mx-3 mb-3 rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(10,16,25,0.65) 0%, rgba(20,31,51,0.55) 50%, rgba(10,16,25,0.65) 100%)',
              backdropFilter: 'blur(40px) saturate(180%)',
              WebkitBackdropFilter: 'blur(40px) saturate(180%)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 -8px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06), inset 0 -1px 0 rgba(0,0,0,0.1)',
            }}
          >
            {/* Top highlight line */}
            <div className="absolute top-0 left-4 right-4 h-[0.5px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <nav className="flex items-center justify-around px-2 py-2">
              {navItems.map((item, i) => {
                const isActive = i === activeIndex;
                const isWhatsApp = item.external;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isWhatsApp ? '_blank' : undefined}
                    rel={isWhatsApp ? 'noopener noreferrer' : undefined}
                    onClick={() => !isWhatsApp && setActiveIndex(i)}
                    className="relative flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-xl transition-all duration-300"
                  >
                    {/* Active background glow */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background: 'linear-gradient(135deg, rgba(200,149,26,0.15) 0%, rgba(200,149,26,0.05) 100%)',
                          boxShadow: '0 0 20px rgba(200,149,26,0.1)',
                        }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                      />
                    )}

                    <div className="relative z-10">
                      <item.icon
                        className={`w-5 h-5 transition-colors duration-300 ${
                          isWhatsApp
                            ? 'text-green-400'
                            : isActive
                            ? 'text-gold-400'
                            : 'text-navy-400'
                        }`}
                      />
                    </div>
                    <span
                      className={`relative z-10 text-[10px] font-medium transition-colors duration-300 ${
                        isWhatsApp
                          ? 'text-green-400'
                          : isActive
                          ? 'text-gold-300'
                          : 'text-navy-500'
                      }`}
                    >
                      {item.label}
                    </span>

                    {/* Active dot indicator */}
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-0.5 w-1 h-1 rounded-full bg-gold-400"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
