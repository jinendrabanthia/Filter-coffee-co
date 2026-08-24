import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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

const deptColors = {
  'Social Media': { bg: '#0891b2', text: '#eef5f6' },
  'Ads': { bg: '#0ea5e9', text: '#1e293b' },
  'Production': { bg: '#dce7e9', text: '#0891b2' },
  'Creative': { bg: '#1e293b', text: '#eef5f6' },
};

function RoleCard({ role, onApply }) {
  const [expanded, setExpanded] = useState(false);
  const color = deptColors[role.dept] || { bg: '#0891b2', text: '#eef5f6' };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="border border-[#1e293b]/10 bg-[#dce7e9] overflow-hidden"
    >
      {/* Card header */}
      <button
        className="w-full text-left p-6 md:p-8 flex items-start justify-between gap-6 group"
        onClick={() => setExpanded(!expanded)}
        data-cursor="hover"
      >
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span
              className="font-display font-bold text-[10px] tracking-widest uppercase px-3 py-1"
              style={{ background: color.bg, color: color.text }}
            >
              {role.dept}
            </span>
            <span className="font-display text-[10px] tracking-widest uppercase text-[#475569] border border-[#475569]/30 px-3 py-1">
              {role.type}
            </span>
            <span className="font-body text-[11px] text-[#475569]">
              📍 {role.location}
            </span>
          </div>
          <h3 className="font-display font-black text-[#1e293b] uppercase text-xl md:text-2xl group-hover:text-[#0891b2] transition-colors duration-300" style={{ letterSpacing: '-0.02em' }}>
            {role.title}
          </h3>
        </div>
        <div className={`text-[#0891b2] text-2xl transition-transform duration-300 mt-1 flex-shrink-0 ${expanded ? 'rotate-45' : ''}`}>
          +
        </div>
      </button>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="px-6 md:px-8 pb-8 border-t border-[#1e293b]/10 pt-6">
              <p className="font-body text-[#1e293b]/70 text-base leading-relaxed mb-6">
                {role.description}
              </p>
              <div className="mb-8">
                <p className="font-display font-bold text-xs tracking-widest uppercase text-[#475569] mb-3">
                  What we're looking for:
                </p>
                <ul className="flex flex-col gap-2">
                  {role.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-3 font-body text-sm text-[#1e293b]/60">
                      <span className="text-[#0891b2] mt-0.5 flex-shrink-0">✦</span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onApply(role)}
                className="bg-[#0891b2] text-[#eef5f6] font-display font-black text-xs tracking-widest uppercase px-8 py-4 hover:bg-[#0ea5e9] hover:text-white transition-colors duration-300"
                data-cursor="hover"
              >
                Apply for This Role →
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ApplicationForm({ role, onClose }) {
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
      className="fixed inset-0 z-50 bg-[#eef5f6]/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 40 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="bg-[#1e293b] w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
      >
        {/* Form header */}
        <div className="bg-[#0891b2] px-8 py-6 flex items-start justify-between">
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
        <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-5">
          {/* Name + Phone row */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: 'name', label: 'Full Name *', type: 'text', required: true, placeholder: 'Your name', colSpan: '' },
              { name: 'phone', label: 'Phone Number *', type: 'tel', required: true, placeholder: '+91 98765 43210', colSpan: '' },
            ].map((f) => (
              <div key={f.name}>
                <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#475569] mb-2">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  required={f.required}
                  placeholder={f.placeholder}
                  value={formData[f.name]}
                  onChange={(e) => setFormData(prev => ({ ...prev, [f.name]: e.target.value }))}
                  className="w-full bg-transparent border-b-2 border-[#eef5f6]/20 focus:border-[#eef5f6] outline-none py-2 font-body text-[#eef5f6] placeholder-[#475569]/60 text-sm transition-colors"
                />
              </div>
            ))}
          </div>

          {/* Email */}
          <div>
            <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#475569] mb-2">
              Email Address *
            </label>
            <input
              type="email"
              required
              placeholder="you@email.com"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full bg-transparent border-b-2 border-[#eef5f6]/20 focus:border-[#eef5f6] outline-none py-2 font-body text-[#eef5f6] placeholder-[#475569]/60 text-sm transition-colors"
            />
          </div>

          {/* Portfolio */}
          <div>
            <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#475569] mb-2">
              Portfolio / LinkedIn / Work Samples
            </label>
            <input
              type="url"
              placeholder="https://yourwork.com (optional)"
              value={formData.portfolio}
              onChange={(e) => setFormData(prev => ({ ...prev, portfolio: e.target.value }))}
              className="w-full bg-transparent border-b-2 border-[#eef5f6]/20 focus:border-[#eef5f6] outline-none py-2 font-body text-[#eef5f6] placeholder-[#475569]/60 text-sm transition-colors"
            />
          </div>

          {/* Why FCC */}
          <div>
            <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#475569] mb-2">
              Why Filter Coffee Co.? *
            </label>
            <textarea
              required
              rows={3}
              placeholder="What excites you about working here? What do you bring to the table?"
              value={formData.why}
              onChange={(e) => setFormData(prev => ({ ...prev, why: e.target.value }))}
              className="w-full bg-transparent border-b-2 border-[#eef5f6]/20 focus:border-[#eef5f6] outline-none py-2 font-body text-[#eef5f6] placeholder-[#475569]/60 text-sm resize-none transition-colors"
            />
          </div>

          {/* Resume Upload */}
          <div>
            <label className="block font-display font-semibold text-[10px] tracking-widest uppercase text-[#475569] mb-3">
              Attach Resume (PDF / DOC)
            </label>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFile}
              className="hidden"
              id="resume-upload"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full border-2 border-dashed border-[#eef5f6]/20 hover:border-[#eef5f6]/50 py-6 flex flex-col items-center gap-2 transition-colors duration-300 group"
              data-cursor="hover"
            >
              <span className="text-2xl">📎</span>
              <span className="font-display font-semibold text-xs tracking-wider uppercase text-[#475569] group-hover:text-[#eef5f6] transition-colors">
                {fileName || 'Click to upload resume'}
              </span>
              <span className="font-body text-[10px] text-[#475569]/60">
                PDF, DOC or DOCX — Max 5MB
              </span>
            </button>
            {fileName && (
              <p className="mt-2 text-xs text-[#0ea5e9] font-body">
                ✦ Resume selected: {fileName}. After submission, please send it directly in WhatsApp.
              </p>
            )}
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#eef5f6] text-[#0891b2] font-display font-black text-sm tracking-widest uppercase py-5 flex items-center justify-center gap-3 hover:bg-[#0891b2] hover:text-[#eef5f6] transition-all duration-300 mt-2"
            data-cursor="hover"
          >
            <span>Send Application via WhatsApp</span>
            <span>📲</span>
          </motion.button>
          <p className="text-[10px] text-[#475569] text-center font-body">
            Your details will open in WhatsApp pre-filled. Please also attach your resume file there.
          </p>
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
    <div className="min-h-screen bg-[#eef5f6]">
      {/* Page hero */}
      <div className="relative pt-32 pb-20 px-6 md:px-12 bg-[#eef5f6] overflow-hidden">
        {/* BG watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="font-display font-black text-[#dce7e9]"
            style={{ fontSize: '22vw', letterSpacing: '-0.05em', whiteSpace: 'nowrap' }}
          >
            CAREERS
          </span>
        </div>

        <div className="max-w-[1600px] mx-auto relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="tracked-out text-[#475569] mb-6"
          >
            ✦ Join the Crew
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="font-display font-black text-[#1e293b] uppercase leading-none mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 9rem)', letterSpacing: '-0.03em' }}
          >
            Work at{' '}
            <span className="text-[#0891b2]">FCC</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="font-body text-[#475569] text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            We're building the loudest, sharpest creative team in the country. If you're hungry, talented, and allergic to mediocrity — you're our people.
          </motion.p>

          {/* Perks strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {['Fast Growth', 'Real Projects', 'No BS Culture', 'Learning Budget', 'Creative Freedom', 'Flexible Hours'].map((perk) => (
              <span
                key={perk}
                className="font-display font-bold text-xs tracking-wider uppercase px-4 py-2 border border-[#1e293b]/10 text-[#475569] hover:border-[#0891b2]/50 hover:text-[#0891b2] transition-all duration-300"
              >
                {perk}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Yellow divider marquee */}
      <div className="bg-[#0891b2] py-4 overflow-hidden -rotate-1 my-0">
        <div className="flex whitespace-nowrap">
          <div className="marquee-track" style={{ animationDuration: '18s' }}>
            {[...Array(4)].map((_, i) => (
              <span key={i} className="inline-block font-display font-black text-[#eef5f6] uppercase text-base tracking-widest mx-6">
                WE'RE HIRING ✦ JOIN THE CREW ✦ MAKE NOISE ✦ AAM YOU? ✦
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Open roles */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-20">
        <div className="mb-10">
          <p className="tracked-out text-[#475569] mb-4">✦ Open Positions ({openRoles.length})</p>
          <h2 className="font-display font-black text-[#1e293b] uppercase text-2xl md:text-4xl" style={{ letterSpacing: '-0.02em' }}>
            Current Openings
          </h2>
        </div>

        <div className="flex flex-col gap-px bg-[#dce7e9]/50">
          {openRoles.map((role) => (
            <RoleCard key={role.id} role={role} onApply={handleApply} />
          ))}
        </div>

        {/* General application CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#1e293b] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-display font-black text-[#eef5f6] uppercase text-xl md:text-3xl mb-2" style={{ letterSpacing: '-0.02em' }}>
              Don't see your role?
            </h3>
            <p className="font-body text-[#eef5f6]/60 text-base">
              If you're exceptional, we'll find a place for you. Send us your work anyway.
            </p>
          </div>
          <button
            onClick={() => { setSelectedRole({ title: 'General Application' }); setShowForm(true); }}
            className="flex-shrink-0 bg-[#eef5f6] text-[#0891b2] font-display font-black text-xs tracking-widest uppercase px-8 py-4 hover:bg-[#0891b2] hover:text-[#eef5f6] transition-all duration-300"
            data-cursor="hover"
          >
            Send General Application →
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
