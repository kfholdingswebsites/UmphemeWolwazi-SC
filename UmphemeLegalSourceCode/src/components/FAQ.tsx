import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'What types of legal firms does Umpheme Wolwazi work with?',
    answer: 'We work with legal firms of all sizes — from boutique practices to large corporate firms. Our services are tailored to each firm\'s unique needs, whether you require litigation support, corporate advisory, regulatory compliance, or comprehensive legal consulting.',
  },
  {
    question: 'How does the initial consultation work?',
    answer: 'Your first consultation is a complimentary 30-minute session where we assess your legal needs, discuss your challenges, and outline how we can help. We respond to all enquiries within 1 business day. If you choose to proceed, we\'ll create a tailored engagement plan with clear deliverables and timelines.',
  },
  {
    question: 'Will I work directly with Kwazi Dladla and his team?',
    answer: 'Absolutely. Kwazi leads a dedicated small team that personally handles every client engagement. The team works closely together on day-to-day tasks, with Kwazi leading all strategy sessions, court appearances, and critical decision-making processes.',
  },
  {
    question: 'What is your success rate and track record?',
    answer: 'Over six years, we\'ve maintained a 98% success rate across more than 500 client engagements. Our track record includes landmark commercial litigation victories, successful M&A transactions exceeding R50 million, and comprehensive compliance transformations.',
  },
  {
    question: 'How do you ensure confidentiality?',
    answer: 'Confidentiality is paramount. We employ bank-grade encryption for all digital communications, strict access controls, and comprehensive NDAs. Our team undergoes regular security training, and we comply with POPIA and international data protection standards.',
  },
  {
    question: 'Can you handle urgent or emergency legal matters?',
    answer: 'Yes. Our Retainer and Enterprise clients have access to priority response times and emergency support. For urgent matters, we can mobilise within hours to protect your interests, including urgent court applications and injunctions.',
  },
  {
    question: 'Do you offer services outside of South Africa?',
    answer: 'While based in South Africa, we have a network of international legal partners across Africa and globally. We regularly assist clients with cross-border transactions, international compliance, and multi-jurisdictional disputes.',
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="border-b border-white/5 last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-white font-medium pr-8 group-hover:text-gold-400 transition-colors">
          {faq.question}
        </span>
        <div className="flex-shrink-0 w-8 h-8 rounded-full glass flex items-center justify-center text-gold-400 group-hover:border-gold-500/30 transition-all">
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-navy-300 text-sm leading-relaxed pb-5 pr-12">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section id="faq" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-navy-950" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold-400 mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            Frequently Asked{' '}
            <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="text-navy-300 text-lg">
            Get answers to common questions about our legal consulting services.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="glass-light rounded-2xl p-6 lg:p-8">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
