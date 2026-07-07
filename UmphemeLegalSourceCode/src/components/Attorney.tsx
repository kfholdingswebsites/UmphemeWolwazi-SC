import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Scale, Award, GraduationCap, Briefcase, Star } from 'lucide-react';

const highlights = [
  {
    icon: Scale,
    label: '6+ Years',
    desc: 'Practicing Law',
  },
  {
    icon: Award,
    label: '98%',
    desc: 'Success Rate',
  },
  {
    icon: GraduationCap,
    label: 'LLB & LLM',
    desc: 'University Quals',
  },
  {
    icon: Briefcase,
    label: '500+',
    desc: 'Matters Handled',
  },
];

export default function AttorneySection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section id="attorney" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/40 to-navy-950" />
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-400/3 rounded-full blur-[150px]" />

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
            Meet Your Lead Attorney
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            Advocate{' '}
            <span className="text-gradient-gold">Kwazi Dladla</span>
          </h2>
          <p className="text-navy-300 text-lg leading-relaxed">
            Founding Partner and Lead Attorney of Umpheme Wolwazi Legal Consulting. 
            One of the best boutique firm attorneys in South Africa.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Image Column */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={headerVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Glow behind */}
              <div className="absolute -inset-4 bg-gradient-to-br from-gold-500/20 to-gold-700/8 rounded-2xl blur-2xl" />

              {/* Image frame */}
              <div className="relative rounded-2xl overflow-hidden border border-gold-500/20 glow-gold">
                <img
                  src="https://i.imgur.com/MY7B2nL.jpeg"
                  alt="Advocate Kwazi Dladla - Lead Attorney at Umpheme Wolwazi Legal Consulting"
                  className="w-full aspect-[3/4] sm:aspect-[4/5] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />

                {/* Overlaid info card */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="glass-gold rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Star className="w-4 h-4 text-gold-300 fill-gold-300" />
                      <span className="text-white font-serif text-lg font-bold">Kwazi Dladla</span>
                    </div>
                    <p className="text-gold-200 text-sm">Lead Attorney & Founding Partner</p>
                  </div>
                </div>
              </div>

              {/* Floating "6+ Years" badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -right-3 glass-gold rounded-xl px-4 py-3 shadow-xl z-10"
              >
                <p className="text-2xl font-bold text-gradient-gold">6+</p>
                <p className="text-[10px] text-gold-300 uppercase tracking-wider">Years</p>
              </motion.div>

              {/* Floating WhatsApp CTA badge */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-3 -left-3 glass-gold rounded-xl px-4 py-3 shadow-xl z-10"
              >
                <a
                  href="https://wa.me/27796257235"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 group"
                >
                  <span className="text-xl">💬</span>
                  <span className="text-xs font-semibold text-green-400 group-hover:text-green-300">
                    WhatsApp Me
                  </span>
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Bio / Info Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Bio Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={headerVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-white font-serif text-2xl font-bold mb-4">
                Elite Boutique Firm. Big Results. Personal Attention.
              </h3>
              <div className="space-y-4 text-navy-300 leading-relaxed">
                <p>
                  Kwazi Dladla is not your typical attorney. As the founding force behind 
                  <strong className="text-white"> Umpheme Wolwazi Legal Consulting</strong>, he built 
                  this boutique practice on one principle: <em>every client deserves the same level 
                  of strategic legal brilliance</em>, whether they're a startup or a major corporation.
                </p>
                <p>
                  Over six years, Kwazi has earned a reputation as one of the most formidable 
                  attorneys in South Africa's boutique legal landscape. His firm is intentionally 
                  elite — and that's precisely what makes it powerful. Every client works directly 
                  with Kwazi and his dedicated small team. No bureaucratic layers, no unnecessary 
                  handoffs — just a focused team committed to winning your case.
                </p>
                <p>
                  His expertise spans commercial litigation, corporate advisory, regulatory 
                  compliance, and contract law — consistently delivering outcomes that larger firms 
                  struggle to match.
                </p>
              </div>
            </motion.div>

            {/* Highlight Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={headerVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {highlights.map((item, i) => {
                const Item = () => {
                  const { ref, isVisible } = useScrollReveal(0.15);
                  return (
                    <motion.div
                      ref={ref}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.5, delay: i * 0.08 }}
                      className="glass-light rounded-xl p-4 text-center hover:bg-white/[0.05] transition-all"
                    >
                      <item.icon className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                      <p className="text-white font-bold text-lg">{item.label}</p>
                      <p className="text-navy-400 text-xs">{item.desc}</p>
                    </motion.div>
                  );
                };
                return <Item key={item.label} />;
              })}
            </motion.div>

            {/* Credentials Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={headerVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              <h4 className="text-sm font-semibold text-navy-400 uppercase tracking-wider mb-3">
                Credentials & Affiliations
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'LLM (Master of Laws)',
                  'LLB (Bachelor of Laws)',
                  'Admitted Advocate',
                  'Legal Practice Council (LPC)',
                  'Black Lawyers Association (BLA)',
                  'Law Society of SA Member',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full text-xs font-medium text-gold-300 bg-gold-500/10 border border-gold-500/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={headerVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <a
                href="https://wa.me/27796257235"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-navy-950 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl hover:from-green-400 hover:to-emerald-400 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25 hover:-translate-y-0.5"
              >
                💬 WhatsApp Kwazi Directly
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-medium text-white glass rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                Book Free Consultation
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
