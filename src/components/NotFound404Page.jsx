import { motion } from 'framer-motion';

export default function NotFound404Page() {
  return (
    <div className="min-h-screen bg-[#F23F7E] text-[#1e293b] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none flex items-center justify-center">
        <span className="font-display font-black text-[#1e293b] text-[40vw] whitespace-nowrap leading-none">
          404
        </span>
      </div>

      <div className="relative z-10 max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-bold text-xs tracking-widest uppercase text-[#D8125B] mb-6"
        >
          ✦ Error 404
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
          className="font-display font-black uppercase text-6xl md:text-9xl mb-6 tracking-tighter leading-none"
        >
          Lost in<br/>the Noise?
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-body text-xl md:text-2xl text-[#1e293b]/90 mb-12"
        >
          The page you're looking for doesn't exist, got deleted, or is just playing hard to get.
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          onClick={() => window.__navigateTo?.('home')}
          className="bg-[#eef5f6] text-[#D8125B] font-display font-black text-sm tracking-widest uppercase px-10 py-5 hover:bg-[#D8125B] hover:text-[#eef5f6] transition-all duration-300"
          data-cursor="hover"
        >
          Take Me Home →
        </motion.button>
      </div>
    </div>
  );
}
