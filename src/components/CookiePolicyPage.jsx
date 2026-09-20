import { motion } from 'framer-motion';

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-[#eef5f6] text-[#1e293b] pb-20 px-6 md:px-12 relative overflow-hidden" style={{ paddingTop: 'max(12rem, 25vh)' }}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
        <span className="font-display font-black text-[#D8125B] text-[20vw] whitespace-nowrap -rotate-6">
          COOKIES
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
          Cookie Policy
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-8 text-[#1e293b]/80 leading-relaxed text-lg"
        >
          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">1. What Are Cookies</h2>
            <p>
              Cookies are small pieces of text sent to your web browser by a website you visit. A cookie file is stored in your web browser and allows our website or a third-party to recognize you and make your next visit easier and the website more useful to you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">2. How We Use Cookies</h2>
            <p>
              When you use and access Filter Coffee Co.'s website, we may place a number of cookies files in your web browser. We use cookies for the following purposes:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>To enable certain functions of the website.</li>
              <li>To provide analytics and understand how visitors interact with our site.</li>
              <li>To store your preferences and personalize content.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">3. Types of Cookies We Use</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential cookies:</strong> We may use essential cookies to authenticate users and prevent fraudulent use of user accounts.</li>
              <li><strong>Analytics cookies:</strong> We may use analytics cookies to track information on how the website is used so that we can make improvements. We may also use analytics cookies to test new advertisements, pages, features or new functionality of the website to see how our users react to them.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-[#D8125B] mb-4">4. Your Choices Regarding Cookies</h2>
            <p>
              If you'd like to delete cookies or instruct your web browser to delete or refuse cookies, please visit the help pages of your web browser. Please note, however, that if you delete cookies or refuse to accept them, you might not be able to use all of the features we offer, you may not be able to store your preferences, and some of our pages might not display properly.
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
