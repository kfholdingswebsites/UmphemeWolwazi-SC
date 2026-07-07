import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  Clock, Shield, TrendingUp, Handshake, Brain, Lock,
} from 'lucide-react';

const benefits = [
  {
    icon: Clock,
    title: 'Rapid Response',
    description: 'Our team responds within 1 business day. Because legal matters don\'t wait, neither do we.',
  },
  {
    icon: Shield,
    title: 'Battle-Tested Strategies',
    description: 'Six years of courtroom victories have refined our approach. We bring proven frameworks to every case.',
  },
  {
    icon: TrendingUp,
    title: 'Results-Driven Approach',
    description: 'We measure success by outcomes, not hours billed. Our 98% success rate speaks for itself.',
  },
  {
    icon: Handshake,
    title: 'Personal Attention',
    description: 'Every client works directly with Kwazi Dladla and his dedicated small team. Hands-on attention on every critical matter.',
  },
  {
    icon: Brain,
    title: 'Strategic Thinking',
    description: 'We think three moves ahead. Our legal strategies anticipate challenges before they emerge.',
  },
  {
    icon: Lock,
    title: 'Absolute Confidentiality',
    description: 'Your information is protected by the highest security standards and unwavering ethical commitment.',
  },
];

export default function Benefits() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section id="benefits" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 to-navy-900/30" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold-500/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold-400 mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            The Umpheme Wolwazi{' '}
            <span className="text-gradient-gold">Advantage</span>
          </h2>
          <p className="text-navy-300 text-lg">
            We don't just practice law — we architect legal victories. Here's what 
            sets Umpheme Wolwazi apart from every other firm.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => {
            const Card = () => {
              const { ref, isVisible } = useScrollReveal(0.1);
              return (
                <motion.div
                  ref={ref}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="group relative rounded-2xl p-6 lg:p-8 glass-light hover:bg-white/[0.06] transition-all duration-500"
                >
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold-500/[0.04] to-transparent" />

                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-5 group-hover:bg-gold-500/20 group-hover:scale-110 transition-all duration-300">
                      <benefit.icon className="w-6 h-6 text-gold-400" />
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-navy-300 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            };
            return <Card key={benefit.title} />;
          })}
        </div>
      </div>
    </section>
  );
}
