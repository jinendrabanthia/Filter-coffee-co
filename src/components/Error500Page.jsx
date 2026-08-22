import { motion } from 'framer-motion';

export default function Error500Page() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
        <span className="font-display font-black text-[#FFD000] text-[30vw] tracking-tighter">
          500
        </span>
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-bold text-xs tracking-widest uppercase text-[#FFD000] mb-4"
        >
          ✦ Server Error
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[#F7F4E3] font-display font-black uppercase text-4xl md:text-6xl tracking-tight mb-6"
        >
          Oops, we spilled <br/>the coffee.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[#F7F4E3]/70 font-body text-lg mb-10"
        >
          Something went wrong on our end. We're working on cleaning up the mess and getting things back to normal.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          href="#/"
          className="inline-block bg-[#FFD000] text-[#0A0A0A] font-display font-bold text-sm px-8 py-4 tracking-wider uppercase hover:bg-white transition-colors duration-300"
          data-cursor="hover"
        >
          Return Home
        </motion.a>
      </div>
    </div>
  );
}
