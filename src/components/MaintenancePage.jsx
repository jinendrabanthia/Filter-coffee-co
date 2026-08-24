import { motion } from 'framer-motion';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-[#eef5f6] flex items-center justify-center relative overflow-hidden px-6">
      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0891b2]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-24 h-24 bg-[#0891b2] rounded-sm mx-auto mb-8 flex items-center justify-center"
        >
          <span className="text-[#eef5f6] font-bold text-3xl font-display leading-none">FC</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[#1e293b] font-display font-black uppercase text-5xl md:text-7xl tracking-tight mb-6"
        >
          Brewing <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0891b2] to-[#0ea5e9]">Updates</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[#1e293b]/70 font-body text-lg md:text-xl mb-10 leading-relaxed"
        >
          We're currently performing some scheduled maintenance to make our digital experience even better. We'll be back online shortly.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#0891b2]/20 bg-[#0891b2]/5"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0891b2] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#0891b2]"></span>
          </span>
          <span className="font-display font-semibold text-xs tracking-widest uppercase text-[#1e293b]">
            System Upgrading
          </span>
        </motion.div>
      </div>
    </div>
  );
}
