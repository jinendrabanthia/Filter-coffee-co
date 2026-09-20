import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SplitFlapText from './SplitFlapText';

const openRoles = [
  {
    id: 1,
    title: 'Social Media Manager',
    type: 'Full-Time',
    location: 'Mumbai / Remote',
    dept: 'Social Media',
    description: 'You live and breathe Instagram, know the algorithm better than your astrologer, and can write captions that stop thumbs cold. You get trends before they trend.',
    requirements: ['2+ years social media experience', 'Strong writing & copywriting chops', 'Canva / basic design skills', 'Data-driven mindset'],
  },
  {
    id: 2,
    title: 'Performance Marketing Executive',
    type: 'Full-Time',
    location: 'Mumbai',
    dept: 'Ads',
    description: "Every rupee should work harder than you do. You know Meta Ads, Google, and you've actually run campaigns that hit ROAS targets — not just set them up.",
    requirements: ['1-3 years paid media experience', 'Meta Ads Manager proficiency', 'Google Ads certified preferred', 'Analytical + creative balance'],
  },
  {
    id: 3,
    title: 'Content Creator / Video Editor',
    type: 'Full-Time / Freelance',
    location: 'Mumbai / Hybrid',
    dept: 'Production',
    description: "Reels that bop. Stories that stick. Short-form is your native language. If you've made something go viral — even once — we want to talk.",
    requirements: ['Premiere Pro / CapCut / DaVinci', 'Strong storytelling instinct', 'Understanding of brand consistency', 'Portfolio required'],
  },
  {
    id: 4,
    title: 'Brand Strategy Intern',
    type: 'Internship',
    location: 'Mumbai',
    dept: 'Creative',
    description: 'Fresh out of or still in college, overflowing with opinions about brands and culture. You research fast, present confidently, and have zero patience for boring work.',
    requirements: ['Marketing / Mass Comm / MBA background', 'Strong PowerPoint / Canva skills', 'Research & presentation ability', 'Bonus: obsession with pop culture'],
  },
];

function RoleRow({ role, onApply }) {
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div className="border-b-2 border-[#1e293b]">
      <div 
        className="relative group py-6 px-2 hover:bg-[#dce7e9]/50 transition-colors duration-300 cursor-pointer overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setExpanded(!expanded)}
        data-cursor="hover"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-20">
          <div className="flex items-center gap-4">
            <h3 className="font-display font-black text-[#1e293b] uppercase text-2xl md:text-4xl lg:text-5xl group-hover:text-[#D8125B] transition-colors duration-300 tracking-tighter">
              {role.title}
            </h3>
            {/* Red dot right next to title */}
            <div className={`w-3 h-3 rounded-full bg-[#ef4444] shadow-[0_0_10px_rgba(239,68,68,0.6)] transition-transform duration-300 ${expanded ? 'scale-125' : 'group-hover:scale-125'}`} />
          </div>
          
          <div className="flex items-center gap-4 md:gap-5 flex-wrap">
            <span className="font-body text-[10px] tracking-widest uppercase font-bold px-4 py-1.5 text-[#2C2E39]" style={{ backgroundColor: '#D8125B' }}>
              {role.type.toLowerCase()}
            </span>
            <span className="font-body text-[10px] tracking-widest uppercase font-bold px-4 py-1.5 text-[#2C2E39]" style={{ backgroundColor: '#D8125B' }}>
              {role.location.toLowerCase()}
            </span>
          </div>
        </div>

        {/* Hover Image follower */}
        <AnimatePresence>
          {isHovered && !expanded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="absolute z-10 pointer-events-none rounded-full overflow-hidden w-20 h-20 md:w-28 md:h-28 shadow-xl hidden md:block"
              style={{ 
                left: mousePos.x, 
                top: mousePos.y,
                x: '-50%',
                y: '-50%'
              }}
            >
              <img 
                src={`https://i.pravatar.cc/150?u=${role.id}`} 
                alt="Team member" 
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="bg-[#dce7e9] overflow-hidden"
          >
            <div className="pl-6 pr-4 md:pl-12 md:pr-6 py-8">
              <p className="font-body text-[#1e293b] text-lg leading-relaxed mb-6 max-w-4xl font-medium">
                {role.description}
              </p>
              <div className="mb-8">
                <p className="font-display font-bold text-xs tracking-widest uppercase text-[#D8125B] mb-4">
                  What we're looking for:
                </p>
                <ul className="flex flex-col gap-3">
                  {role.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-3 font-body text-base text-[#1e293b]">
                      <span className="text-[#D8125B] mt-0.5 flex-shrink-0">✦</span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onApply(role)}
                className="bg-[#D8125B] text-[#eef5f6] font-display font-black text-xs tracking-widest uppercase px-8 py-4 hover:bg-[#F23F7E] hover:text-white transition-colors duration-300 rounded shadow-[4px_4px_0_#1e293b]"
                data-cursor="hover"
              >
                Apply for This Role →
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Sub-component for Bento Perk Card
function PerkCard({ title, bg, border, text, image, span, isCenter, route }) {
  const shadowStyle = isCenter 
    ? "8px 8px 0px -1px #0f766e" // Solid block shadow for center
    : "none";
  
  const glowStyle = isCenter 
    ? "0px 0px 30px 10px rgba(20,184,166,0.3)" // Soft teal glow for center
    : "none";

  return (
    <motion.div
      onClick={() => route && window.__navigateTo(route)}
      whileHover={{ 
        y: -4,
        scale: 1.02
      }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`relative w-full border-[1.5px] overflow-hidden flex items-center justify-center rounded-xl cursor-pointer group ${span ? 'h-full min-h-[160px] md:min-h-[auto]' : 'h-24 md:h-[110px]'}`}
      style={{ 
        backgroundColor: image ? 'transparent' : bg, 
        color: image ? '#ffffff' : (text || '#1e293b'), 
        borderColor: border || '#1e293b',
        boxShadow: isCenter ? `${shadowStyle}, ${glowStyle}` : "none",
        zIndex: isCenter ? 10 : 1
      }}
      data-cursor="hover"
    >
      {/* Background Image */}
      {image && (
        <>
          <img 
            src={image} 
            alt={title} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 z-0" 
          />
          <div className="absolute inset-0 bg-black/40 z-[1]" />
        </>
      )}
      
      {/* Text Content */}
      <h4 
        className="relative z-[2] font-display font-black uppercase text-xl md:text-2xl lg:text-[28px] leading-[0.9] tracking-tighter text-center"
        style={image ? { textShadow: '0px 2px 16px rgba(0,0,0,1)', color: '#ffffff' } : {}}
      >
        {title.split(' ').map((word, wIdx) => <span key={wIdx} className="block">{word}</span>)}
      </h4>
    </motion.div>
  );
}

function ApplicationForm({ role, onClose }) {
  // ... omitting unchanged code for brevity ...
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    portfolio: '',
    why: '',
    resume: null,
  });
  const [fileName, setFileName] = useState('');
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, resume: file }));
      setFileName(file.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, phone, portfolio, why } = formData;
    const text = encodeURIComponent(
      `🙋 *New Job Application — ${role?.title || 'General'}*\n\n` +
      `*Name:* ${name}\n` +
      `*Email:* ${email}\n` +
      `*Phone:* ${phone}\n` +
      `${portfolio ? `*Portfolio:* ${portfolio}\n` : ''}` +
      `\n*Why FCC?*\n${why}\n\n` +
      `*Resume:* ${fileName ? `📎 ${fileName} (please share via WhatsApp file attachment after this message)` : 'Not attached'}\n\n` +
      `Excited to be part of the Filter Coffee Co. team! ☕`
    );
    window.open(`https://wa.me/919820710033?text=${text}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-[#eef5f6]/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 40 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="bg-[#1e293b] w-full max-w-4xl max-h-[90vh] overflow-y-auto relative border-4 border-[#D8125B] shadow-[12px_12px_0_#D8125B]"
      >
        {/* Form header */}
        <div className="bg-[#D8125B] px-8 py-6 flex items-start justify-between">
          <div>
            <p className="font-display font-bold text-[10px] tracking-widest uppercase text-[#eef5f6]/50 mb-1">
              Applying for
            </p>
            <h3 className="font-display font-black text-[#eef5f6] uppercase text-xl md:text-2xl" style={{ letterSpacing: '-0.02em' }}>
              {role?.title || 'Join Our Team'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#eef5f6]/50 hover:text-[#eef5f6] text-2xl font-light mt-1"
            data-cursor="hover"
          >
            ×
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} className="p-6 md:p-8 flex flex-col gap-5">
          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: 'name', label: 'Full Name *', type: 'text', required: true, placeholder: 'Your name' },
              { name: 'phone', label: 'Phone Number *', type: 'tel', required: true, placeholder: '+91 98765 43210' },
            ].map((f) => (
              <div key={f.name}>
                <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#94a3b8] mb-2">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  required={f.required}
                  placeholder={f.placeholder}
                  value={formData[f.name]}
                  onChange={(e) => setFormData(prev => ({ ...prev, [f.name]: e.target.value }))}
                  className="w-full bg-transparent border-b-2 border-[#eef5f6]/20 focus:border-[#eef5f6] outline-none py-2 font-body text-[#eef5f6] placeholder-[#eef5f6]/30 text-sm md:text-base transition-colors"
                />
              </div>
            ))}
          </div>
          <div>
            <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#94a3b8] mb-2">Email Address *</label>
            <input type="email" required placeholder="you@email.com" value={formData.email} onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))} className="w-full bg-transparent border-b-2 border-[#eef5f6]/20 focus:border-[#eef5f6] outline-none py-2 font-body text-[#eef5f6] placeholder-[#eef5f6]/30 text-sm md:text-base transition-colors" />
          </div>
          <div>
            <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#94a3b8] mb-2">Portfolio / LinkedIn / Work Samples</label>
            <input type="url" placeholder="https://yourwork.com (optional)" value={formData.portfolio} onChange={(e) => setFormData(prev => ({ ...prev, portfolio: e.target.value }))} className="w-full bg-transparent border-b-2 border-[#eef5f6]/20 focus:border-[#eef5f6] outline-none py-2 font-body text-[#eef5f6] placeholder-[#eef5f6]/30 text-sm md:text-base transition-colors" />
          </div>
          <div>
            <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#94a3b8] mb-2">Why Filter Coffee Co.? *</label>
            <textarea required rows={3} placeholder="What excites you about working here?" value={formData.why} onChange={(e) => setFormData(prev => ({ ...prev, why: e.target.value }))} className="w-full bg-transparent border-b-2 border-[#eef5f6]/20 focus:border-[#eef5f6] outline-none py-2 font-body text-[#eef5f6] placeholder-[#eef5f6]/30 text-sm md:text-base resize-none transition-colors" />
          </div>
          <div>
            <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#94a3b8] mb-3">Attach Resume (PDF / DOC)</label>
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={handleFile} className="hidden" id="resume-upload" />
            <button type="button" onClick={() => fileRef.current?.click()} className="w-full border-2 border-dashed border-[#eef5f6]/20 hover:border-[#eef5f6]/50 py-6 flex flex-col items-center gap-2 transition-colors duration-300 group" data-cursor="hover">
              <span className="text-2xl">📎</span>
              <span className="font-display font-semibold text-sm tracking-wider uppercase text-[#94a3b8] group-hover:text-[#eef5f6] transition-colors">{fileName || 'Click to upload resume'}</span>
              <span className="font-body text-[11px] text-[#94a3b8]/60">PDF, DOC or DOCX — Max 5MB</span>
            </button>
          </div>
          <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-[#eef5f6] text-[#D8125B] font-display font-black text-sm tracking-widest uppercase py-5 flex items-center justify-center gap-3 hover:bg-[#D8125B] hover:text-[#eef5f6] transition-all duration-300 mt-2" data-cursor="hover">
            <span>Send Application via WhatsApp</span><span>📲</span>
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleApply = (role) => {
    setSelectedRole(role);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F3ED]">
      {/* 1. Split Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[80vh]">
        {/* Left: Dark Teal */}
        <div className="bg-[#0b1f24] flex flex-col justify-center pl-8 pr-4 md:pl-24 md:pr-12 pb-20 lg:pb-0" style={{ paddingTop: 'max(15rem, 30vh)' }}>
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="font-display font-black text-[#eef5f6] uppercase leading-[0.9] tracking-tighter"
            style={{ fontSize: 'clamp(5rem, 14vw, 15rem)' }}
          >
            WORK<br/>AT FCC
          </motion.h1>
        </div>
        
        {/* Right: Video Loop */}
        <div className="relative h-[40vh] lg:h-auto bg-[#1e293b] overflow-hidden group">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-[10s] group-hover:scale-105"
          >
            <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27ee851b9fc55653c0762cfef69e1ab30daeeb2&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
          </video>
          <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-white font-display text-[10px] tracking-widest uppercase flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
            VIDEO LOOP
          </div>
        </div>
      </div>

      {/* 2. Dividing Marquee */}
      <div className="bg-[#2563eb] py-3 overflow-hidden border-y border-[#1e293b]">
        <div className="flex whitespace-nowrap">
          <div className="marquee-track" style={{ animationDuration: '15s' }}>
            {[...Array(6)].map((_, i) => (
              <span key={i} className="inline-block font-display font-black text-[#ffffff] uppercase text-sm md:text-base tracking-widest mx-6">
                WE'RE HIRING ✦ JOIN THE CREW ✦ MAKE NOISE ✦ 
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Perks Bento Grid */}
      <div className="w-full mx-auto pl-6 pr-4 md:pl-12 md:pr-6 lg:pl-20 lg:pr-10 pt-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 items-stretch">
          {/* Column 1 */}
          <div className="flex flex-col gap-3 md:gap-4">
            <PerkCard 
              title="REAL PROJECTS" 
              bg="#eef5f6" 
              image="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=300&auto=format&fit=crop" 
              route="perk-real-projects"
            />
            <PerkCard 
              title="LEARNING BUDGET" 
              bg="#231f20" 
              text="#eef5f6"
              image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=300&auto=format&fit=crop" 
              route="perk-learning-budget"
            />
          </div>
          {/* Column 2 */}
          <div className="flex">
            <PerkCard 
              title="NO BS CULTURE" 
              bg="#14b8a6" 
              border="#0f766e" 
              span={true} 
              isCenter={true}
              route="perk-no-bs-culture"
            />
          </div>
          {/* Column 3 */}
          <div className="flex flex-col gap-3 md:gap-4">
            <PerkCard 
              title="FLEXIBLE HOURS" 
              bg="#eee6d8" 
              image="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=300&auto=format&fit=crop"
              route="perk-flexible-hours"
            />
            <PerkCard 
              title="CREATIVE FREEDOM" 
              bg="#e5e7eb" 
              image="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=300&auto=format&fit=crop" 
              route="perk-creative-freedom"
            />
          </div>
        </div>
      </div>

      {/* 4. Openings Section */}
      <div className="w-full mx-auto pl-6 pr-4 md:pl-16 md:pr-8 lg:pl-32 lg:pr-12 pb-24">
        <div className="mb-6 flex justify-center md:justify-start overflow-x-hidden">
          <SplitFlapText
            words={["CURRENT OPENINGS", "JOIN OUR TEAM", "WE ARE HIRING"]}
            flipDuration={0.12}
            stagger={0.06}
            cycleDelay={2400}
            charset="alpha"
            flipsPerChar={8}
            tileColor="#1e293b"
            textColor="#eef5f6"
            tileRadius={6}
            gap={1}
            fontSize="clamp(1.8rem, 7vw, 6rem)"
            loop
            padTo={16}
          />
        </div>

        <div className="border-t-[3px] border-[#1e293b]">
          {openRoles.map((role) => (
            <RoleRow key={role.id} role={role} onApply={handleApply} />
          ))}
        </div>
        
        {/* General application CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#1e293b] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-lg shadow-[6px_6px_0_#D8125B]"
        >
          <div>
            <h3 className="font-display font-black text-[#eef5f6] uppercase text-2xl md:text-4xl mb-2 tracking-tighter" style={{ letterSpacing: '-0.02em' }}>
              Don't see your role?
            </h3>
            <p className="font-body text-[#eef5f6]/80 text-base md:text-lg">
              If you're exceptional, we'll find a place for you. Send us your work anyway.
            </p>
          </div>
          <button
            onClick={() => { setSelectedRole({ title: 'General Application' }); setShowForm(true); }}
            className="flex-shrink-0 bg-[#D8125B] text-[#eef5f6] font-display font-black text-xs tracking-widest uppercase px-8 py-4 hover:bg-[#eef5f6] hover:text-[#D8125B] transition-all duration-300 shadow-[3px_3px_0_#eef5f6] hover:translate-y-1 hover:shadow-none"
            data-cursor="hover"
          >
            General Application →
          </button>
        </motion.div>
      </div>

      {/* Application form modal */}
      <AnimatePresence>
        {showForm && (
          <ApplicationForm
            role={selectedRole}
            onClose={() => { setShowForm(false); setSelectedRole(null); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
