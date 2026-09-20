import { motion } from 'framer-motion';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#eef5f6] text-[#1e293b] pb-20 px-6 md:px-12 relative overflow-hidden" style={{ paddingTop: 'max(12rem, 25vh)' }}>
      {/* 3D background — desktop only; CSS gradient fallback on mobile */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
        <span className="font-display font-black text-[#D8125B] text-[20vw] whitespace-nowrap -rotate-6">
          PRIVACY
        </span>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 font-body">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-bold text-xs tracking-widest uppercase text-[#D8125B] mb-4"
        >
          ? Legal
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display font-black uppercase text-5xl md:text-7xl mb-12 tracking-tight"
        >
          Privacy Policy
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-8 text-[#1e293b]/80 leading-relaxed text-lg"
        >
          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">1. Information We Collect</h2>
            <p>
              When you interact with Filter Coffee Co., whether by applying for a job, reaching out for a project, or simply browsing our site, we may collect information that you voluntarily provide (like your name, email, phone number, and company details) through our forms and communications.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">2. How We Use Your Information</h2>
            <p>
              We use the collected information to:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Respond to your project inquiries and applications.</li>
              <li>Communicate with you directly via WhatsApp, email, or phone.</li>
              <li>Improve our website and services based on user interaction.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">3. WhatsApp Communications</h2>
            <p>
              Our website heavily utilizes WhatsApp for direct communication. By using our contact or application forms, you agree to format a message that will be sent from your personal WhatsApp account. We do not have access to your personal messages outside of the conversation thread you initiate with us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">4. Third-Party Services</h2>
            <p>
              We don't sell, trade, or rent your personal information to others. We may use third-party service providers to help us operate our business and the Site or administer activities on our behalf, such as sending out newsletters or surveys.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">5. Cookies</h2>
            <p>
              We may use "cookies" to enhance user experience. Your web browser places cookies on its hard drive for record-keeping purposes and sometimes to track information about them. You may choose to set your web browser to refuse cookies or to alert you when cookies are being sent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">6. Changes to this Policy</h2>
            <p>
              Filter Coffee Co. has the discretion to update this privacy policy at any time. When we do, we will revise the updated date at the bottom of this page. We encourage users to frequently check this page for any changes.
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
