import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sipho Mthembu',
    role: 'Managing Partner, Mthembu & Associates',
    quote: 'Kwazi and his team turned what seemed like an impossible case into a landmark victory for our firm. Their strategic brilliance and relentless preparation set them apart from every other consultant we\'ve worked with.',
    rating: 5,
    initials: 'SM',
  },
  {
    name: 'Dr. Nomsa Khumalo',
    role: 'CEO, KhumaCorp Holdings',
    quote: 'Umpheme Wolwazi doesn\'t just provide legal advice — they become an extension of your leadership team. Their corporate advisory work saved us millions during our merger process.',
    rating: 5,
    initials: 'NK',
  },
  {
    name: 'James van der Berg',
    role: 'Senior Partner, VDB Legal Group',
    quote: 'In six years, I\'ve never seen a consulting firm match the quality, speed, and personal attention that Kwazi Dladla delivers. They are our go-to for every complex matter.',
    rating: 5,
    initials: 'JV',
  },
  {
    name: 'Thandiwe Nkosi',
    role: 'Legal Director, Nkosi Enterprises',
    quote: 'The regulatory compliance framework they built for us was nothing short of exceptional. We went from constant anxiety about compliance to total confidence. Worth every cent.',
    rating: 5,
    initials: 'TN',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/30 via-navy-950 to-navy-950" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/3 rounded-full blur-[200px]" />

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
            Client Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            Trusted by{' '}
            <span className="text-gradient-gold">Industry Leaders</span>
          </h2>
          <p className="text-navy-300 text-lg">
            Don't take our word for it. Hear from the legal professionals and 
            executives who trust Umpheme Wolwazi with their most critical matters.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-2xl p-8 lg:p-12 glass-light"
              >
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-gold-400/20 mb-6" />

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />
                  ))}
                </div>

                {/* Quote text */}
                <blockquote className="text-white text-lg lg:text-xl font-serif italic leading-relaxed mb-8">
                  "{testimonials[current].quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-950 font-bold text-sm">
                    {testimonials[current].initials}
                  </div>
                  <div>
                    <p className="text-white font-semibold">
                      {testimonials[current].name}
                    </p>
                    <p className="text-navy-400 text-sm">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-8 bg-gold-400'
                        : 'w-1.5 bg-navy-600 hover:bg-navy-500'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-navy-300 hover:text-gold-400 hover:border-gold-500/30 transition-all"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-navy-300 hover:text-gold-400 hover:border-gold-500/30 transition-all"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
