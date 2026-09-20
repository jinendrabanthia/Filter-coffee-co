import { motion } from 'framer-motion';

export default function AccessibilityStatementPage() {
  return (
    <div className="min-h-screen bg-[#eef5f6] text-[#1e293b] pb-20 px-6 md:px-12 relative overflow-hidden" style={{ paddingTop: 'max(12rem, 25vh)' }}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
        <span className="font-display font-black text-[#D8125B] text-[18vw] whitespace-nowrap -rotate-6">
          ACCESSIBILITY
        </span>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 font-body">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-bold text-xs tracking-widest uppercase text-[#D8125B] mb-4"
        >
          ? Commitment
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display font-black uppercase text-5xl md:text-7xl mb-12 tracking-tight"
        >
          Accessibility Statement
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-8 text-[#1e293b]/80 leading-relaxed text-lg"
        >
          <section>
            <p className="text-xl">
              Filter Coffee Co. is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">Conformance Status</h2>
            <p>
              The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to improve accessibility for people with disabilities. We strive to be partially conformant with WCAG 2.1 level AA. Partially conformant means that some parts of the content may not fully conform to the accessibility standard.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">Feedback</h2>
            <p>
              We welcome your feedback on the accessibility of Filter Coffee Co.'s website. Please let us know if you encounter accessibility barriers:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>
                E-mail:{' '}
                <a href="mailto:hello@filtercoffeeco.com" className="text-[#D8125B] hover:underline" data-cursor="hover">
                  hello@filtercoffeeco.com
                </a>
              </li>
              <li>
                WhatsApp:{' '}
                <a href="https://wa.me/919820710033" target="_blank" rel="noopener noreferrer" className="text-[#D8125B] hover:underline" data-cursor="hover">
                  +91 9820710033
                </a>
              </li>
            </ul>
            <p className="mt-4">
              We try to respond to feedback within 2 business days.
            </p>
          </section>

          <div className="mt-16 pt-8 border-t border-[#1e293b]/20 text-sm text-[#1e293b]/50">
            Last updated: {new Date().toLocaleDateString()}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
