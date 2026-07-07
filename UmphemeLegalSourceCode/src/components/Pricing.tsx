import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Consultation',
    subtitle: 'Perfect for initial assessments',
    price: 'R2,500',
    period: 'per session',
    features: [
      '90-minute strategy session',
      'Case viability assessment',
      'Risk analysis report',
      'Written recommendations',
      'Follow-up email support',
    ],
    cta: 'Book Session',
    popular: false,
  },
  {
    name: 'Retainer',
    subtitle: 'For ongoing legal needs',
    price: 'R15,000',
    period: 'per month',
    features: [
      'Dedicated legal team',
      'Priority 2-hour response time',
      'Monthly compliance reviews',
      'Contract drafting & review',
      'Unlimited phone consultations',
      'Quarterly strategy sessions',
      'Direct access to Kwazi Dladla',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Enterprise',
    subtitle: 'Full-service legal partnership',
    price: 'Custom',
    period: 'tailored pricing',
    features: [
      'Everything in Retainer, plus:',
      'On-site legal support',
      'Board meeting attendance',
      'M&A transaction support',
      'Regulatory liaison services',
      'Executive legal training',
      '24/7 emergency hotline',
    ],
    cta: 'Contact Us',
    popular: false,
  },
];

function PricingCard({ plan, index }: { plan: typeof plans[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`relative rounded-2xl p-8 flex flex-col ${
        plan.popular
          ? 'glass-gold lg:scale-105 glow-gold'
          : 'glass-light'
      } hover:bg-white/[0.06] transition-all duration-500 group`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            Most Popular
          </div>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
        <p className="text-navy-400 text-sm">{plan.subtitle}</p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className={`text-4xl font-bold ${plan.popular ? 'text-gradient-gold' : 'text-white'}`}>
            {plan.price}
          </span>
        </div>
        <span className="text-navy-400 text-sm">{plan.period}</span>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
            <span className="text-navy-200 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 group/btn ${
          plan.popular
            ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 hover:from-gold-300 hover:to-gold-400 hover:shadow-lg hover:shadow-gold-500/25 hover:-translate-y-0.5'
            : 'glass text-white hover:bg-white/10 hover:border-gold-500/30'
        }`}
      >
        {plan.cta}
        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </a>
    </motion.div>
  );
}

export default function Pricing() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section id="pricing" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/30 to-navy-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold-500/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold-400 mb-4">
            Investment
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            Transparent{' '}
            <span className="text-gradient-gold">Pricing</span>
          </h2>
          <p className="text-navy-300 text-lg">
            Premium legal services at fair, transparent rates. Choose the engagement 
            model that fits your firm's needs.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-start">
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={headerVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-navy-400 text-sm mt-12"
        >
          All prices exclude VAT. Custom payment arrangements available for qualifying clients.
        </motion.p>
      </div>
    </section>
  );
}
