import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const services = [
  {
    number: '01',
    title: 'Strategic Litigation',
    subtitle: 'Win Cases That Matter',
    description: 'Our litigation approach combines deep legal knowledge with innovative strategies. We handle high-stakes commercial disputes, employment matters, and constitutional law with precision.',
    features: ['High Court & Supreme Court appearances', 'Alternative dispute resolution', 'Class action management', 'Arbitration & mediation'],
    accent: 'from-gold-400 to-amber-500',
    quote: 'Every case deserves a strategy as unique as the challenge it presents.',
  },
  {
    number: '02',
    title: 'Corporate Advisory',
    subtitle: 'Build Unshakeable Foundations',
    description: 'From startup formation to multinational compliance, we provide the strategic counsel that powers business growth while mitigating risk.',
    features: ['Mergers & acquisitions', 'Corporate governance', 'Due diligence reviews', 'Shareholder agreements'],
    accent: 'from-gold-500 to-gold-700',
    quote: 'The strongest businesses are built on the strongest legal foundations.',
  },
  {
    number: '03',
    title: 'Regulatory & Compliance',
    subtitle: 'Stay Ahead of the Law',
    description: 'Navigate South Africa\'s complex regulatory environment with confidence. We ensure your operations exceed compliance standards at every level.',
    features: ['POPIA compliance', 'BBBEE advisory', 'Industry-specific regulation', 'Compliance audits'],
    accent: 'from-amber-500 to-gold-600',
    quote: 'Compliance isn\'t a burden — it\'s your competitive advantage when done right.',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1 }}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
        isEven ? '' : 'lg:direction-rtl'
      }`}
    >
      {/* Content */}
      <div className={isEven ? '' : 'lg:order-2 lg:text-left'} style={{ direction: 'ltr' }}>
        <span className={`text-6xl lg:text-8xl font-bold bg-gradient-to-b ${service.accent} bg-clip-text text-transparent opacity-30`}>
          {service.number}
        </span>
        <h3 className="text-2xl lg:text-3xl font-serif font-bold text-white -mt-6 mb-2">
          {service.title}
        </h3>
        <p className="text-gold-400 font-medium text-sm mb-4 tracking-wide uppercase">
          {service.subtitle}
        </p>
        <p className="text-navy-300 leading-relaxed mb-6">
          {service.description}
        </p>
        <ul className="space-y-3 mb-8">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
              <span className="text-navy-200 text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-gold-400 font-medium text-sm hover:text-gold-300 transition-colors group"
        >
          Learn More
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* Visual Card */}
      <div className={isEven ? '' : 'lg:order-1'} style={{ direction: 'ltr' }}>
        <div className="relative rounded-2xl overflow-hidden glass-light p-8 lg:p-12 group hover:bg-white/[0.05] transition-all duration-500">
          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.accent}`} />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gold-500/5 rounded-full blur-[80px] group-hover:bg-gold-500/10 transition-colors duration-500" />
          
          <div className="relative z-10 space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400/20 to-gold-600/10 flex items-center justify-center">
              <span className="text-2xl font-bold text-gold-400">{service.number}</span>
            </div>
            <blockquote className="text-white font-serif text-xl italic leading-relaxed">
              "{service.quote}"
            </blockquote>
            <div className="flex items-center gap-3">
              <img
                src="https://i.imgur.com/MY7B2nL.jpeg"
                alt="Kwazi Dladla"
                className="w-10 h-10 rounded-full object-cover object-center border border-gold-500/30"
              />
              <div>
                <p className="text-white text-sm font-semibold">Kwazi Dladla</p>
                <p className="text-navy-400 text-xs">Lead Attorney</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/50 to-navy-950" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/3 rounded-full blur-[200px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold-400 mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            Comprehensive Legal{' '}
            <span className="text-gradient-gold">Solutions</span>
          </h2>
          <p className="text-navy-300 text-lg">
            Every legal challenge demands a tailored approach. Our service suite 
            covers the full spectrum of legal needs for modern firms.
          </p>
        </motion.div>

        {/* Services */}
        <div className="space-y-20 lg:space-y-32">
          {services.map((service, i) => (
            <ServiceCard key={service.number} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
