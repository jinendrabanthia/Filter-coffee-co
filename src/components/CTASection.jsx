import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Torus } from '@react-three/drei';

// Detect mobile for skipping 3D canvas
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isMobile;
}

function FloatingBlob3D() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={2}>
        <mesh position={[-2, 0, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <MeshDistortMaterial color="#D8125B" distort={0.5} speed={3} roughness={0.2} metalness={0.4} opacity={0.18} transparent />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
        <mesh position={[2.5, 0.5, -1]}>
          <torusGeometry args={[0.8, 0.25, 16, 60]} />
          <meshStandardMaterial color="#F23F7E" roughness={0.3} metalness={0.5} opacity={0.25} transparent />
        </mesh>
      </Float>
      <Float speed={1.2} floatIntensity={1}>
        <mesh position={[0, -1.5, 0.5]}>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.2} opacity={0.15} transparent />
        </mesh>
      </Float>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} color="#D8125B" intensity={1} />
    </>
  );
}

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const isMobile = useIsMobile();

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
    <section ref={ref} id="contact" className="relative py-24 md:py-40 overflow-hidden" style={{ backgroundColor: '#1e293b' }}>
      {/* 3D background canvas — desktop only; CSS gradient fallback on mobile */}
      {isMobile ? (
        // Lightweight CSS gradient blobs instead of WebGL on mobile
        <div className="absolute inset-0 opacity-40 pointer-events-none" aria-hidden="true">
          <div style={{
            position: 'absolute', top: '10%', left: '-10%',
            width: '60%', height: '60%', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(216,18,91,0.18) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }} />
          <div style={{
            position: 'absolute', bottom: '10%', right: '-5%',
            width: '50%', height: '50%', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(242,63,126,0.12) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }} />
        </div>
      ) : (
        <div className="absolute inset-0 opacity-50 pointer-events-none">
          <Canvas camera={{ position: [0, 0, 5] }} dpr={[1, 1.5]}>
            <FloatingBlob3D />
          </Canvas>
        </div>
      )}

      {/* Large background text */}
      <div
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display font-black whitespace-nowrap"
          style={{ fontSize: '25vw', letterSpacing: '-0.05em', color: 'rgba(17,17,16,0.05)' }}
        >
          LET'S GO
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto pl-6 pr-6 md:pl-20 md:pr-10 lg:pl-32 lg:pr-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">

          {/* Left — headline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.p variants={itemVariants} className="tracked-out mb-6" style={{ color: '#475569' }}>
              ✦ Get in Touch
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="font-display font-black uppercase leading-none mb-8"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 7rem)', letterSpacing: '-0.03em', color: '#eef5f6' }}
            >
              Ready to
              <br />
              Make{' '}
              <span className="relative inline-block">
                Noise?
                <motion.span
                  className="absolute left-0 right-0 -z-10"
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: 0.5, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                  style={{ height: '35%', bottom: '10%', transformOrigin: 'left', backgroundColor: '#D8125B', opacity: 0.75 }}
                />
              </span>
            </motion.h2>
            <motion.p variants={itemVariants} className="font-body text-lg leading-relaxed mb-10 max-w-md" style={{ color: '#dce7e9' }}>
              Let's cook something bold. Whether you're a startup finding your voice or a brand ready to level up — we're in.
            </motion.p>

            {/* Direct links */}
            <motion.div variants={itemVariants} className="flex flex-col gap-4">
              <a
                href="https://wa.me/919820710033"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-display font-bold text-sm tracking-wider uppercase transition-colors duration-300"
                style={{ color: '#eef5f6' }}
                onMouseEnter={e => e.currentTarget.style.color = '#D8125B'}
                onMouseLeave={e => e.currentTarget.style.color = '#eef5f6'}
                data-cursor="hover"
              >
                <span className="text-2xl">📱</span>
                <span>+91 98207 10033</span>
              </a>
              <a
                href="https://www.instagram.com/filtercoffeeco/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-display font-bold text-sm tracking-wider uppercase transition-colors duration-300"
                style={{ color: '#eef5f6' }}
                onMouseEnter={e => e.currentTarget.style.color = '#D8125B'}
                onMouseLeave={e => e.currentTarget.style.color = '#eef5f6'}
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
                  <label className="block font-display font-semibold text-xs tracking-widest uppercase mb-2" style={{ color: '#475569' }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required={field.required}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={(e) => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full bg-transparent outline-none py-3 font-body text-base transition-colors duration-300"
                    style={{
                      borderBottom: '2px solid rgba(17,17,16,0.3)',
                      color: '#eef5f6',
                    }}
                    onFocus={e => e.currentTarget.style.borderBottomColor = '#D8125B'}
                    onBlur={e => e.currentTarget.style.borderBottomColor = 'rgba(17,17,16,0.3)'}
                  />
                </div>
              ))}

              <div>
                <label className="block font-display font-semibold text-xs tracking-widest uppercase mb-2" style={{ color: '#475569' }}>
                  Tell us about your project *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="What are you trying to achieve? What's your budget ballpark? Any deadlines?"
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-transparent outline-none py-3 font-body text-base transition-colors duration-300 resize-none"
                  style={{
                    borderBottom: '2px solid rgba(17,17,16,0.3)',
                    color: '#eef5f6',
                  }}
                  onFocus={e => e.currentTarget.style.borderBottomColor = '#D8125B'}
                  onBlur={e => e.currentTarget.style.borderBottomColor = 'rgba(17,17,16,0.3)'}
                />
              </div>

              {/* Submit → WhatsApp */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 w-full font-display font-black text-sm tracking-wider uppercase py-5 flex items-center justify-center gap-3 transition-all duration-300"
                style={{ backgroundColor: '#eef5f6', color: '#D8125B' }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#D8125B';
                  e.currentTarget.style.color = '#eef5f6';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#eef5f6';
                  e.currentTarget.style.color = '#D8125B';
                }}
                data-cursor="hover"
              >
                <span>Send on WhatsApp</span>
                <span>📲</span>
              </motion.button>
              <p className="text-[10px] text-center font-body tracking-wider" style={{ color: '#475569' }}>
                This will open WhatsApp with your message pre-filled.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
