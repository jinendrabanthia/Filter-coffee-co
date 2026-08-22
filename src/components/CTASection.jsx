import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Torus } from '@react-three/drei';

function FloatingBlob3D() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={2}>
        <mesh position={[-2, 0, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <MeshDistortMaterial color="#FFD000" distort={0.5} speed={3} roughness={0.2} metalness={0.4} opacity={0.18} transparent />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
        <mesh position={[2.5, 0.5, -1]}>
          <torusGeometry args={[0.8, 0.25, 16, 60]} />
          <meshStandardMaterial color="#FE330A" roughness={0.3} metalness={0.5} opacity={0.25} transparent />
        </mesh>
      </Float>
      <Float speed={1.2} floatIntensity={1}>
        <mesh position={[0, -1.5, 0.5]}>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial color="#F7F4E3" roughness={0.4} metalness={0.2} opacity={0.15} transparent />
        </mesh>
      </Float>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} color="#FFD000" intensity={1} />
    </>
  );
}

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, company, message } = formData;
    const text = encodeURIComponent(
      `Hi Filter Coffee Co.! 👋\n\n` +
      `My name is *${name}*${company ? ` from *${company}*` : ''} and I'd love to discuss a project.\n\n` +
      `📧 Email: ${email}\n\n` +
      `💬 Message:\n${message}\n\n` +
      `Looking forward to brewing something bold together! ☕`
    );
    window.open(`https://wa.me/919820710033?text=${text}`, '_blank');
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } },
  };

  return (
    <section ref={ref} id="contact" className="relative bg-[#F7F4E3] py-24 md:py-40 overflow-hidden">
      {/* 3D background canvas */}
      <div className="absolute inset-0 opacity-50 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <FloatingBlob3D />
        </Canvas>
      </div>

      {/* Large background text */}
      <div
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display font-black text-[#0A0A0A]/5 whitespace-nowrap"
          style={{ fontSize: '25vw', letterSpacing: '-0.05em' }}
        >
          LET'S GO
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">

          {/* Left — headline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.p variants={itemVariants} className="tracked-out text-[#888880] mb-6">
              ✦ Get in Touch
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="font-display font-black text-[#0A0A0A] uppercase leading-none mb-8"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 7rem)', letterSpacing: '-0.03em' }}
            >
              Ready to
              <br />
              Make{' '}
              <span className="relative inline-block">
                Noise?
                <motion.span
                  className="absolute bottom-0 left-0 right-0 bg-[#FFD000] -z-10"
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: 0.5, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                  style={{ height: '35%', bottom: '10%', transformOrigin: 'left' }}
                />
              </span>
            </motion.h2>
            <motion.p variants={itemVariants} className="font-body text-[#1C1C1C] text-lg leading-relaxed mb-10 max-w-md">
              Let's cook something bold. Whether you're a startup finding your voice or a brand ready to level up — we're in.
            </motion.p>

            {/* Direct links */}
            <motion.div variants={itemVariants} className="flex flex-col gap-4">
              <a
                href="https://wa.me/919820710033"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-display font-bold text-sm tracking-wider uppercase text-[#0A0A0A] hover:text-[#FE330A] transition-colors duration-300"
                data-cursor="hover"
              >
                <span className="text-2xl">📱</span>
                <span>+91 98207 10033</span>
              </a>
              <a
                href="https://www.instagram.com/filtercoffeeco/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-display font-bold text-sm tracking-wider uppercase text-[#0A0A0A] hover:text-[#FE330A] transition-colors duration-300"
                data-cursor="hover"
              >
                <span className="text-2xl">📸</span>
                <span>@filtercoffeeco</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {[
                { name: 'name', label: 'Your Name *', type: 'text', required: true, placeholder: 'Rahul / Priya / ...' },
                { name: 'email', label: 'Email Address *', type: 'email', required: true, placeholder: 'you@brand.com' },
                { name: 'company', label: 'Company / Brand', type: 'text', required: false, placeholder: 'Your brand name (optional)' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block font-display font-semibold text-xs tracking-widest uppercase text-[#888880] mb-2">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required={field.required}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={(e) => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full bg-transparent border-b-2 border-[#0A0A0A]/30 focus:border-[#0A0A0A] outline-none py-3 font-body text-[#0A0A0A] placeholder-[#888880] transition-colors duration-300 text-base"
                  />
                </div>
              ))}

              <div>
                <label className="block font-display font-semibold text-xs tracking-widest uppercase text-[#888880] mb-2">
                  Tell us about your project *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="What are you trying to achieve? What's your budget ballpark? Any deadlines?"
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-transparent border-b-2 border-[#0A0A0A]/30 focus:border-[#0A0A0A] outline-none py-3 font-body text-[#0A0A0A] placeholder-[#888880] transition-colors duration-300 resize-none text-base"
                />
              </div>

              {/* Submit → WhatsApp */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 w-full bg-[#0A0A0A] text-[#FFD000] font-display font-black text-sm tracking-wider uppercase py-5 flex items-center justify-center gap-3 hover:bg-[#FFD000] hover:text-[#0A0A0A] transition-all duration-300"
                data-cursor="hover"
              >
                <span>Send on WhatsApp</span>
                <span>📲</span>
              </motion.button>
              <p className="text-[10px] text-[#888880] text-center font-body tracking-wider">
                This will open WhatsApp with your message pre-filled.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
