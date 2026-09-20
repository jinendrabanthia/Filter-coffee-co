import { motion } from 'framer-motion';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#1e293b] text-[#eef5f6] pb-20 px-6 md:px-12 relative overflow-hidden" style={{ paddingTop: 'max(12rem, 25vh)' }}>
      {/* 3D background — desktop only; CSS gradient fallback on mobile */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
        <span className="font-display font-black text-[#eef5f6] text-[20vw] whitespace-nowrap -rotate-6">
          TERMS
        </span>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 font-body">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-bold text-xs tracking-widest uppercase text-[#F23F7E] mb-4"
        >
          ? Legal
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display font-black uppercase text-5xl md:text-7xl mb-12 tracking-tight"
        >
          Terms of Service
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-8 text-[#eef5f6]/80 leading-relaxed text-lg"
        >
          <section>
            <h2 className="text-2xl font-display font-bold text-[#eef5f6] mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Filter Coffee Co. website ("Site"), you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#eef5f6] mb-4">2. Intellectual Property</h2>
            <p>
              All content included on this site, such as text, graphics, logos, images, as well as the compilation thereof, and any software used on the site, is the property of Filter Coffee Co. or its suppliers and protected by copyright and other laws that protect intellectual property and proprietary rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#eef5f6] mb-4">3. Use License</h2>
            <p>
              Permission is granted to temporarily view the materials on Filter Coffee Co.'s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Modify or copy the materials.</li>
              <li>Use the materials for any commercial purpose, or for any public display.</li>
              <li>Attempt to decompile or reverse engineer any software contained on the website.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#eef5f6] mb-4">4. Client Communications</h2>
            <p>
              Inquiries submitted through our forms (including WhatsApp links) do not constitute a binding agency-client relationship until a formal contract is signed. We reserve the right to decline projects or applications at our discretion.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#eef5f6] mb-4">5. Disclaimer</h2>
            <p>
              The materials on Filter Coffee Co.'s website are provided on an 'as is' basis. Filter Coffee Co. makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <div className="mt-16 pt-8 border-t border-[#eef5f6]/20 text-sm text-[#eef5f6]/50">
            Last updated: {new Date().toLocaleDateString()}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
