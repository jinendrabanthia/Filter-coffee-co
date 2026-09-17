import { motion } from 'framer-motion';

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-[#eef5f6] flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02]">
        <span className="font-display font-black text-[#D8125B] text-[25vw] tracking-tighter whitespace-nowrap">
          SUCCESS
        </span>
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto mt-20">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-20 h-20 bg-[#D8125B] rounded-full mx-auto mb-8 flex items-center justify-center shadow-[0_0_50px_rgba(255,208,0,0.3)]"
        >
          <svg className="w-10 h-10 text-[#eef5f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[#1e293b] font-display font-black uppercase text-4xl md:text-6xl tracking-tight mb-6"
        >
          Message <span className="text-[#D8125B]">Received</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[#1e293b]/70 font-body text-lg mb-10"
        >
          Thanks for reaching out! We've received your message and our team will get back to you shortly with a fresh brew of ideas.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          href="#/"
          className="inline-block border border-[#D8125B] text-[#D8125B] font-display font-bold text-sm px-8 py-4 tracking-wider uppercase hover:bg-[#D8125B] hover:text-[#eef5f6] transition-colors duration-300"
          data-cursor="hover"
        >
          Return Home
        </motion.a>
      </div>
    </div>
  );
}
