import { motion } from 'framer-motion';
import { useScrollReveal, useCountUp } from '../hooks/useScrollReveal';

const stats = [
  { value: 500, suffix: '+', label: 'Clients Served', description: 'Legal firms trust our expertise' },
  { value: 98, suffix: '%', label: 'Success Rate', description: 'Cases resolved favourably' },
  { value: 6, suffix: '+', label: 'Years Experience', description: 'Of continuous excellence' },
  { value: 50, suffix: 'M+', label: 'Recovered', description: 'In settlements & judgments' },
];

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal();
  const count = useCountUp(stat.value, 2000, isVisible);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative text-center p-6 group"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
      <p className="text-4xl sm:text-5xl font-bold text-gradient-gold mb-2">
        {count}{stat.suffix}
      </p>
      <p className="text-white font-semibold text-sm mb-1">{stat.label}</p>
      <p className="text-navy-400 text-xs">{stat.description}</p>
    </motion.div>
  );
}

export default function SocialProof() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy-900/50" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logos row */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-navy-400 mb-2">
            Trusted by the Best of the Best
          </p>
          <p className="text-navy-500 text-sm max-w-lg mx-auto">
            An elite boutique firm with an outsized reputation — our clients choose us because we deliver results that larger firms can't match.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
