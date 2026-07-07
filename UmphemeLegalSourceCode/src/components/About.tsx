import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Scale, BookOpen, Gavel, Building2 } from 'lucide-react';

const features = [
  {
    icon: Scale,
    title: 'Litigation & Dispute Resolution',
    description: 'Strategic courtroom representation that turns complex disputes into decisive victories for your firm.',
  },
  {
    icon: BookOpen,
    title: 'Corporate Legal Advisory',
    description: 'Comprehensive counsel for mergers, acquisitions, compliance, and governance frameworks.',
  },
  {
    icon: Gavel,
    title: 'Regulatory Compliance',
    description: 'Navigate the evolving regulatory landscape with confidence. We keep your firm ahead of requirements.',
  },
  {
    icon: Building2,
    title: 'Commercial Contracts',
    description: 'Bulletproof contracts and commercial agreements that protect your interests and accelerate growth.',
  },
];

export default function About() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold-400 mb-4">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            A Legacy of Legal{' '}
            <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="text-navy-300 text-lg leading-relaxed">
            For over six years, Umpheme Wolwazi Legal Consulting has stood as a beacon of 
            unwavering legal expertise. We're an elite boutique firm — and that's our 
            strength. Under the visionary leadership of Kwazi Dladla and his dedicated 
            team, we've proven that size doesn't define impact. We are one of the best 
            of our kind.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const FeatureCard = () => {
              const { ref, isVisible } = useScrollReveal(0.15);
              return (
                <motion.div
                  ref={ref}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="group relative rounded-2xl p-6 lg:p-8 glass-light hover:bg-white/[0.06] transition-all duration-500 cursor-default"
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-5 group-hover:bg-gold-500/20 transition-colors duration-300">
                      <feature.icon className="w-6 h-6 text-gold-400" />
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-navy-300 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-gold-400 to-gold-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
                </motion.div>
              );
            };
            return <FeatureCard key={feature.title} />;
          })}
        </div>
      </div>
    </section>
  );
}
