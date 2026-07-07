import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight, MessageCircle, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { useState, useRef } from 'react';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

const initialFormData: FormData = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
};

export default function CTA() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    const recipient = 'info@umphemewolwazi.co.za';
    const subject = encodeURIComponent(
      `Free Consultation Request – ${formData.fullName} | ${formData.service || 'General Inquiry'}`
    );

    const body = encodeURIComponent(
      [
        `--- New Consultation Request ---`,
        ``,
        `Full Name: ${formData.fullName}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone || 'Not provided'}`,
        `Firm / Company: ${formData.company || 'Not provided'}`,
        `Service Required: ${formData.service || 'Not specified'}`,
        ``,
        `Details:`,
        `${formData.message || 'No additional details provided.'}`,
        ``,
        `---`,
        `Sent from Umpheme Wolwazi Legal Consulting website`,
      ].join('\n')
    );

    // Open the user's email client with the pre-filled email
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

    // Show success state after a brief delay to let the email client open
    setTimeout(() => {
      setIsSending(false);
      setFormSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setFormSubmitted(false);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/50 to-navy-950" />
      <div className="absolute inset-0 noise" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gold-500/5 rounded-full blur-[200px]" />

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
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            Ready to{' '}
            <span className="text-gradient-gold">Take Action?</span>
          </h2>
          <p className="text-navy-300 text-lg">
            Your first consultation is on us. Let's discuss how Umpheme Wolwazi
            can transform your legal outcomes.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="glass-light rounded-2xl p-6 lg:p-8">
              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-gold-400" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2">
                    Your Email Client Has Opened!
                  </h3>
                  <p className="text-navy-300 mb-2">
                    Please send the pre-filled email from your email application.
                    Once received, we'll respond within <span className="text-white font-medium">1 business day</span>.
                  </p>
                  <p className="text-navy-400 text-sm mb-6">
                    If your email client didn't open, you can reach us directly at{' '}
                    <a
                      href="mailto:info@umphemewolwazi.co.za"
                      className="text-gold-400 hover:text-gold-300 underline underline-offset-2 transition-colors"
                    >
                      info@umphemewolwazi.co.za
                    </a>{' '}
                    or WhatsApp us at{' '}
                    <a
                      href="https://wa.me/27796257235"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold-400 hover:text-gold-300 underline underline-offset-2 transition-colors"
                    >
                      +27 79 625 7235
                    </a>
                  </p>
                  <button
                    onClick={handleReset}
                    className="text-sm text-navy-400 hover:text-gold-400 transition-colors underline underline-offset-2"
                  >
                    Submit another request
                  </button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-sm text-navy-300 mb-2 font-medium">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm text-navy-300 mb-2 font-medium">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm text-navy-300 mb-2 font-medium">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+27 79 625 7235"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm text-navy-300 mb-2 font-medium">
                        Firm / Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your firm name"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm text-navy-300 mb-2 font-medium">
                      Service Required
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all text-sm appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-navy-900">Select a service</option>
                      <option value="Strategic Litigation" className="bg-navy-900">Strategic Litigation</option>
                      <option value="Corporate Advisory" className="bg-navy-900">Corporate Advisory</option>
                      <option value="Regulatory Compliance" className="bg-navy-900">Regulatory Compliance</option>
                      <option value="Commercial Contracts" className="bg-navy-900">Commercial Contracts</option>
                      <option value="Other" className="bg-navy-900">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm text-navy-300 mb-2 font-medium">
                      Tell Us About Your Matter
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Briefly describe your legal needs..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSending}
                    className="group w-full flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-navy-950 bg-gradient-to-r from-gold-400 to-gold-500 rounded-xl hover:from-gold-300 hover:to-gold-400 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/25 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    {isSending ? (
                      <>
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Opening Email...
                      </>
                    ) : (
                      <>
                        Request Free Consultation
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-navy-500 text-xs text-center">
                    Clicking the button will open your email app with a pre-filled message to send directly to our team. We respond within 1 business day.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-light rounded-2xl p-6">
              <h3 className="text-white font-bold text-lg mb-6">Contact Information</h3>
              <div className="space-y-5">
                <a
                  href="https://wa.me/27796257235"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors">
                    <MessageCircle className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-navy-400 text-xs uppercase tracking-wider mb-1">WhatsApp</p>
                    <p className="text-white text-sm group-hover:text-gold-400 transition-colors">
                      +27 79 625 7235
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:info@umphemewolwazi.co.za"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors">
                    <Mail className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-navy-400 text-xs uppercase tracking-wider mb-1">Email</p>
                    <p className="text-white text-sm group-hover:text-gold-400 transition-colors">
                      info@umphemewolwazi.co.za
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-navy-400 text-xs uppercase tracking-wider mb-1">Office</p>
                    <p className="text-white text-sm">
                      No 89, Block 9
                      <br />
                      The Blyde Riverestate
                      <br />
                      South Africa
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* How it works mini-guide */}
            <div className="glass-light rounded-2xl p-6">
              <h3 className="text-white font-bold text-lg mb-4">How It Works</h3>
              <div className="space-y-4">
                {[
                  { step: '1', text: 'Fill out the form & send the email' },
                  { step: '2', text: 'We respond within 1 business day' },
                  { step: '3', text: 'Free 30-min consultation is scheduled' },
                  { step: '4', text: 'Receive a tailored legal strategy' },
                ].map((item) => (
                  <div key={item.step} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-gold-500/15 flex items-center justify-center flex-shrink-0">
                      <span className="text-gold-400 text-xs font-bold">{item.step}</span>
                    </div>
                    <span className="text-navy-200 text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
