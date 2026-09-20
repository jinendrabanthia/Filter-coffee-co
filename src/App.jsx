import { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import StatsSection from './components/StatsSection';
import Footer from './components/Footer';
import ServicesPage from './components/ServicesPage';
import WorkPage from './components/WorkPage';
import ContactPage from './components/ContactPage';
import CareersPage from './components/CareersPage';
import GalleryPage from './components/GalleryPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsOfServicePage from './components/TermsOfServicePage';
import NotFound404Page from './components/NotFound404Page';
import CookiePolicyPage from './components/CookiePolicyPage';
import AccessibilityStatementPage from './components/AccessibilityStatementPage';
import MaintenancePage from './components/MaintenancePage';
import Error500Page from './components/Error500Page';
import ThankYouPage from './components/ThankYouPage';
import ServiceDetailPage from './components/ServiceDetailPage';
import PerkDetailPage from './components/PerkDetailPage';

// ─── Service detail data ──────────────────────────────────────────────────────
const SERVICE_DATA = {
  'digital-marketing': {
    id: '01', title: 'Digital Marketing', face: 'Front',
    accent: '#D8125B',
    slug: 'digital-marketing',
    description: 'Data-driven strategies that amplify your reach, engage your audience, and deliver measurable ROI across every digital channel.',
    heroImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1800&q=85',
    scenes: [
      {
        eyebrow: "DATA & ANALYTICS",
        title: "Measure everything.\nScale confidently.",
        description: "We dive deep into the metrics that matter. Stop guessing what works and start investing in strategies proven by real user data.",
        image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1200&q=85'
      },
      {
        eyebrow: "PERFORMANCE SEO",
        title: "Rank higher.\nConvert better.",
        description: "Technical optimization meets compelling content. We build an organic foundation that brings high-intent customers directly to your door.",
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85'
      },
      {
        eyebrow: "CONVERSION OPTIMIZATION",
        title: "Turn clicks into\nloyal customers.",
        description: "Every touchpoint is optimized for conversion. We relentlessly A/B test layouts, copy, and flows to maximize your total revenue.",
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85'
      }
    ],
  },
  'social-media': {
    id: '02', title: 'Social Media', face: 'Back',
    accent: '#7c3aed',
    slug: 'social-media',
    description: 'Thumb-stopping content and community management that builds loyal audiences and converts followers into brand evangelists.',
    heroImg: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1800&q=85',
    scenes: [
      {
        eyebrow: "CONTENT STRATEGY",
        title: "Stop the scroll.\nStart the conversation.",
        description: "We craft visually stunning, highly engaging content designed specifically for the unique algorithms of Instagram, TikTok, and LinkedIn.",
        image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=1200&q=85'
      },
      {
        eyebrow: "COMMUNITY MANAGEMENT",
        title: "Build loyalty.\nFoster engagement.",
        description: "We don't just post and ghost. Our team actively engages with your community, responding to comments and nurturing true brand advocates.",
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=85'
      },
      {
        eyebrow: "TREND FORECASTING",
        title: "Stay relevant.\nMove fast.",
        description: "We keep our ear to the ground, identifying emerging trends and adapting your strategy in real-time to keep your brand at the forefront.",
        image: 'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?w=1200&q=85'
      }
    ],
  },
  'production': {
    id: '03', title: 'Production', face: 'Right',
    accent: '#F23F7E',
    slug: 'production',
    description: 'Cinematic-grade video, photography, and creative production that makes your brand impossible to ignore.',
    heroImg: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=1800&q=85',
    scenes: [
      {
        eyebrow: "PRE-PRODUCTION",
        title: "Concept.\nStoryboard. Plan.",
        description: "Every great visual starts with a solid foundation. We handle the scripting, location scouting, and talent casting to ensure a flawless shoot.",
        image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&q=85'
      },
      {
        eyebrow: "CINEMATIC SHOOT",
        title: "Lights. Camera.\nAction.",
        description: "Our world-class crew utilizes industry-leading equipment to capture breathtaking 4K footage and stunning high-resolution photography.",
        image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=1200&q=85'
      },
      {
        eyebrow: "POST-PRODUCTION",
        title: "Edit. Color.\nPerfect.",
        description: "The magic happens in the edit. We stitch together the narrative with precision color grading, sound design, and crisp visual effects.",
        image: 'https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?w=1200&q=85'
      }
    ],
  },
  'influencer': {
    id: '04', title: 'Influencer', face: 'Left',
    accent: '#c8a96e',
    slug: 'influencer',
    description: 'Strategic partnerships with authentic voices that align with your brand values and reach your ideal customers.',
    heroImg: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=1800&q=85',
    scenes: [
      {
        eyebrow: "TALENT DISCOVERY",
        title: "Find your voice.\nMatch your ethos.",
        description: "We don't just look at follower counts. We handpick creators whose aesthetic and audience perfectly align with your brand's core values.",
        image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&q=85'
      },
      {
        eyebrow: "CAMPAIGN MANAGEMENT",
        title: "Negotiate. Contract.\nExecute.",
        description: "We handle the entire lifecycle—from initial outreach and rate negotiation to drafting iron-clad contracts and managing deliverables.",
        image: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=1200&q=85'
      },
      {
        eyebrow: "ROI TRACKING",
        title: "Track the impact.\nMeasure the success.",
        description: "Using custom tracking links and promo codes, we provide transparent, actionable reporting on exactly how each partnership performed.",
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=85'
      }
    ],
  },
  'content': {
    id: '05', title: 'Content', face: 'Top',
    accent: '#059669',
    slug: 'content',
    description: 'Compelling copy, articles, and creative assets that tell your brand story and keep your audience coming back for more.',
    heroImg: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1800&q=85',
    scenes: [
      {
        eyebrow: "COPYWRITING",
        title: "Words that connect.\nStories that sell.",
        description: "From engaging blog posts to persuasive landing pages, we craft copy that captures your brand's unique voice and drives action.",
        image: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=1200&q=85'
      },
      {
        eyebrow: "VISUAL DESIGN",
        title: "Aesthetics with\npurpose.",
        description: "We design eye-catching infographics, elegant e-books, and cohesive brand assets that elevate your content beyond just plain text.",
        image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=85'
      },
      {
        eyebrow: "CONTENT DISTRIBUTION",
        title: "Amplify your message.\nReach the masses.",
        description: "Creating great content is only half the battle. We ensure it gets seen through strategic distribution across email, PR, and social channels.",
        image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=1200&q=85'
      }
    ],
  },
  'ads': {
    id: '06', title: 'Ads', face: 'Bottom',
    accent: '#FF3B00',
    slug: 'ads',
    description: 'Performance-led advertising campaigns across Meta, Google, and beyond — maximising your ad spend with precision targeting.',
    heroImg: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1800&q=85',
    scenes: [
      {
        eyebrow: "STRATEGY & TARGETING",
        title: "Find the audience.\nHit the bullseye.",
        description: "We build advanced audience cohorts using first-party data, lookalike modeling, and hyper-specific behavioral targeting to minimize wasted spend.",
        image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1200&q=85'
      },
      {
        eyebrow: "CREATIVE TESTING",
        title: "Test rapidly.\nIterate constantly.",
        description: "We deploy dozens of ad creatives simultaneously, aggressively pausing the losers and scaling the winners to maximize your ROAS.",
        image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=1200&q=85'
      },
      {
        eyebrow: "FUNNEL OPTIMIZATION",
        title: "Click to cart.\nSeamlessly.",
        description: "An ad is only as good as its landing page. We analyze the entire user journey to ensure high conversion rates from the first impression to the final sale.",
        image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=85'
      }
    ],
  },
  'creative': {
    id: '07', title: 'Creative & Branding', face: 'Creative',
    accent: '#d97706',
    slug: 'creative',
    description: 'Bold brand identities, iconic design systems, and unforgettable visual experiences that set your brand apart.',
    heroImg: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1800&q=85',
    scenes: [
      {
        eyebrow: "BRAND IDENTITY",
        title: "Craft the look.\nOwn the narrative.",
        description: "From logos to complete design systems, we build brand identities that leave an indelible impression.",
        image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&q=85'
      },
      {
        eyebrow: "VISUAL SYSTEMS",
        title: "Consistent.\nCohesive. Iconic.",
        description: "Design rules, typography scales, and color palettes that make your brand recognizable in a split second.",
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=85'
      },
      {
        eyebrow: "PACKAGING & PRINT",
        title: "Tangible craft.\nShelf standout.",
        description: "Tactile packaging, merchandise, and collateral that customers want to keep and showcase.",
        image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1200&q=85'
      }
    ],
  },
  'events': {
    id: '08', title: 'Events & Experiences', face: 'Events',
    accent: '#7c3aed',
    slug: 'events',
    description: 'Immersive brand activations, pop-ups, and experiential events that turn curious attendees into lifelong advocates.',
    heroImg: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1800&q=85',
    scenes: [
      {
        eyebrow: "EXPERIENTIAL DESIGN",
        title: "Moments that resonate.\nSpaces that inspire.",
        description: "We design immersive environments and sensory touchpoints that spark genuine human connection.",
        image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=1200&q=85'
      },
      {
        eyebrow: "ACTIVATIONS & POP-UPS",
        title: "Show up loud.\nStay unforgettable.",
        description: "From product launches to high-energy pop-up cafes, we produce activations that dominate social timelines.",
        image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=85'
      },
      {
        eyebrow: "EVENT COVERAGE",
        title: "Capture the buzz.\nExtend the reach.",
        description: "High-definition photo, video, and live social dispatching ensure the energy reaches millions beyond the venue.",
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=85'
      }
    ],
  },
  'pr': {
    id: '09', title: 'Public Relations', face: 'PR',
    accent: '#059669',
    slug: 'pr',
    description: 'High-impact press features, strategic media outreach, and reputation management that build unshakeable credibility.',
    heroImg: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1800&q=85',
    scenes: [
      {
        eyebrow: "MEDIA RELATIONS",
        title: "Top-tier coverage.\nCredible authority.",
        description: "We land your brand on the covers and columns that decision-makers and tastemakers actually read.",
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?w=1200&q=85'
      },
      {
        eyebrow: "NARRATIVE BUILDING",
        title: "Shape the conversation.\nLead the industry.",
        description: "We craft compelling thought leadership, founder profiles, and press releases that command attention.",
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=85'
      },
      {
        eyebrow: "CRISIS & REPUTATION",
        title: "Protect the craft.\nSustain the trust.",
        description: "Proactive reputation strategies and clear communications that keep your brand standing tall through any storm.",
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&q=85'
      }
    ],
  },
};

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="scroll-progress"
      style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
      aria-hidden="true"
    />
  );
}

function MainSite() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <StatsSection />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  // Simple hash-based routing
  const getPageFromHash = (hash) => {
    if (!hash || hash === '#' || hash === '#/') return 'home';
    if (hash === '#/services') return 'services';
    if (hash === '#/work') return 'work';
    if (hash === '#/contact') return 'contact';
    if (hash === '#/careers') return 'careers';
    if (hash === '#/gallery') return 'gallery';
    if (hash === '#/privacy') return 'privacy';
    if (hash === '#/terms') return 'terms';
    if (hash === '#/cookies') return 'cookies';
    if (hash === '#/accessibility') return 'accessibility';
    if (hash === '#/maintenance') return 'maintenance';
    if (hash === '#/500') return '500';
    if (hash === '#/thank-you') return 'thank-you';

    // Service detail pages
    const serviceMatch = hash.match(/^#\/service-(.+)$/);
    if (serviceMatch) {
      let sSlug = serviceMatch[1];
      if (sSlug === 'influencer-marketing') sSlug = 'influencer';
      if (SERVICE_DATA[sSlug]) return `service-${sSlug}`;
    }
    
    // Perk detail pages
    const perkMatch = hash.match(/^#\/perk-(.+)$/);
    if (perkMatch) return `perk-${perkMatch[1]}`;
    
    // Ignore internal anchor links on the home page
    if (['#about', '#stats'].includes(hash)) return 'home';
    
    return '404';
  };

  const [page, setPage] = useState(getPageFromHash(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getPageFromHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Expose navigate globally for footer/navbar links
  window.__navigateTo = (p) => {
    if (p === 'home') window.location.hash = '';
    else window.location.hash = `#/${p}`;
    setPage(p);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {page.startsWith('perk-') ? (
        (() => {
          const slug = page.replace('perk-', '');
          return (
            <>
              <Navbar />
              <PerkDetailPage slug={slug} />
            </>
          );
        })()
      ) : page.startsWith('service-') ? (
        (() => {
          const slug = page.replace('service-', '');
          const svc = SERVICE_DATA[slug];
          return svc ? (
            <>
              <Navbar />
              <ServiceDetailPage service={svc} />
              <Footer />
            </>
          ) : null;
        })()
      ) : page === 'services' ? (
        <>
          <Navbar />
          <ServicesPage />
          <Footer />
        </>
      ) : page === 'work' ? (
        <>
          <Navbar />
          <WorkPage />
          <Footer />
        </>
      ) : page === 'contact' ? (
        <>
          <Navbar />
          <ContactPage />
          <Footer />
        </>
      ) : page === 'gallery' ? (
        <>
          <Navbar />
          <GalleryPage />
          <Footer />
        </>
      ) : page === 'careers' ? (
        <>
          <Navbar />
          <CareersPage />
          <Footer />
        </>
      ) : page === 'privacy' ? (
        <>
          <Navbar />
          <PrivacyPolicyPage />
          <Footer />
        </>
      ) : page === 'terms' ? (
        <>
          <Navbar />
          <TermsOfServicePage />
          <Footer />
        </>
      ) : page === '404' ? (
        <>
          <Navbar />
          <NotFound404Page />
          <Footer />
        </>
      ) : page === 'cookies' ? (
        <>
          <Navbar />
          <CookiePolicyPage />
          <Footer />
        </>
      ) : page === 'accessibility' ? (
        <>
          <Navbar />
          <AccessibilityStatementPage />
          <Footer />
        </>
      ) : page === 'maintenance' ? (
        <MaintenancePage />
      ) : page === '500' ? (
        <>
          <Navbar />
          <Error500Page />
          <Footer />
        </>
      ) : page === 'thank-you' ? (
        <>
          <Navbar />
          <ThankYouPage />
          <Footer />
        </>
      ) : (
        <MainSite />
      )}
    </>
  );
}
