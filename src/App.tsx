/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  ChevronDown,
  BarChart3, 
  ShieldCheck, 
  Cpu, 
  Briefcase, 
  GraduationCap,
  Sparkles,
  ArrowUpRight,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";

const PROJECTS = [
  {
    title: "Portfolio Intelligence & Diversification Engine",
    company: "Groww",
    description: "Transforming data anxiety into investing confidence. Designed an 'Active Gatekeeper' using Jaccard Similarity to prevent portfolio overlap in real-time.",
    impact: "83% Overlap Detection | 15-20% Retention Optimization",
    category: "Fintech",
    icon: <BarChart3 className="w-5 h-5 text-gold-accent" />,
    prototypes: [
      { label: "Internal Analysis Engine", url: "https://aistudio.google.com/apps/drive/1zqGyiBIIwjGDCbFQB3P9jkuT2q__otaf?showPreview=true&showAssistant=true&fullscreenApplet=true" },
      { label: "User Facing Report Card", url: "https://aistudio.google.com/apps/drive/1dcOivrmN9HD6czqNrfaQl50cEPt0aSLK?showAssistant=true&showPreview=true&resourceKey=&fullscreenApplet=true" }
    ],
    caseStudyLink: "https://drive.google.com/file/d/1VSIi55J-cxheTSIrded0OgsJooM1FyQZ/view?usp=sharing"
  },
  {
    title: "Trust & Safety Product Strategy",
    company: "LinkedIn",
    description: "Defined a 4-layer AI defense roadmap including real-time Omni-Scanner detection and Trusted Hiring Badge for platform integrity.",
    impact: "Modeled 40% Fraud Reduction | $240M+ Revenue Protected",
    category: "Platform Integrity",
    icon: <ShieldCheck className="w-5 h-5 text-gold-accent" />,
    prototypes: [
      { label: "AI Scanner Engine", url: "https://aistudio.google.com/apps/drive/1BN9GPnxyc6vdv0nfgNMI_byluWzFzBDJ?showAssistant=true&showPreview=true&resourceKey=&fullscreenApplet=true" },
      { label: "Verified Badge UX", url: "https://aistudio.google.com/apps/drive/1oBNCnpFoE-aJHIK1cKwH82Bl1fvv5i7o?showAssistant=true&showPreview=true&resourceKey=&fullscreenApplet=true" },
      { label: "Fraud Detection Logic", url: "https://aistudio.google.com/apps/drive/1Tu3-0KJ5KZpkxsdo3FKG4ct8xTAYud4E?showAssistant=true&showPreview=true&resourceKey=&fullscreenApplet=true" },
      { label: "Trust Dashboard", url: "https://aistudio.google.com/apps/drive/1GLuw7jQrq1OCXsfAHb-9Xy82ZRfpcuLo?showAssistant=true&showPreview=true&resourceKey=&fullscreenApplet=true" }
    ],
    caseStudyLink: "https://drive.google.com/file/d/10r1DB5eCtY0p86nA1fo89z6T-Ln88Fde/view?usp=sharing"
  },
  {
    title: "Lucid: AI Co-Pilot",
    company: "Tech Mahindra",
    description: "Technical product strategy for a B2C financial decision engine. Optimized latency to <2s for 50k MAU and SMS parsing logic.",
    impact: "60% Impulse Purchase Reduction | 40% D30 Retention",
    category: "AI/Fintech",
    icon: <Cpu className="w-5 h-5 text-gold-accent" />,
    prototypes: [
      { label: "Interactive AI Console", url: "https://aistudio.google.com/apps/5c68f656-bf76-4edc-97a6-d31546204d72?fullscreenApplet=true&showPreview=true&showAssistant=true" }
    ],
    caseStudyLink: "https://docs.google.com/presentation/d/1-hbWkrOU2c5z92Bbh3Bq431wUbHzko09/edit?usp=drivesdk&ouid=116135857778159933420&rtpof=true&sd=true"
  },
  {
    title: "BeyondIRR: Investor Success Engine",
    company: "BeyondIRR (APM Case)",
    description: "Architected 'Beginner Mode' to solve 89% user drop-off. Designed automated rationale generator and simplified selection frameworks for first-time investors.",
    impact: "Designed to 300% Conversion Lift | Comprehensive PRD & Strategy",
    category: "Product Strategy",
    icon: <Sparkles className="w-5 h-5 text-gold-accent" />,
    prototypes: [
      { label: "Recommendation Wireframe", url: "https://v0-fund-recommendation-wireframe.vercel.app/" }
    ],
    caseStudyLink: "https://docs.google.com/document/d/1uRTMboWcapCe8RduVD0qBcYp0b5E3wFbnHSQlLyljVU/edit?usp=sharing"
  },
  {
    title: "Zepto: Quick-Commerce Trust Ecosystem",
    company: "Zepto (PRD Case)",
    description: "Architected a trust-building framework for high-value electronics & apparel. Designed a 4-pillar system including Brand Authorization and 7-Day Easy Returns to unlock non-grocery GMV.",
    impact: "+12% Targeted AOV Growth | Comprehensive PRD & UX Prototype",
    category: "E-commerce Strategy",
    icon: <Briefcase className="w-5 h-5 text-gold-accent" />,
    prototypes: [
      { label: "High-Trust UX Prototype", url: "https://v0-zepto-quick-commerce-prototype.vercel.app/" }
    ],
    caseStudyLink: "https://drive.google.com/file/d/1C-5J6on9LkAYg6BYlOblXeGxXtdysDw8/view?usp=sharing"
  }
];

const EXPERIENCE = [
  {
    role: "Associate Product Manager",
    company: "Tech Mahindra (Lucid AI)",
    period: "Sept 2024 - Present",
    desc: "Driving end-to-end strategy for B2C financial decision engine. Identifed '3-second decision window' friction point. Launched '7-Day Wishlist' achieving 60% reduction in impulse purchases."
  },
  {
    role: "Software Engineer (Product Discovery and Development)",
    company: "Tech Mahindra (SIMPONI SOA)",
    period: "",
    desc: "Modernized Indosat Ooredoo’s enterprise billing for 100M+ subscribers by migrating 34 legacy APIs. Increased release cadence by 25% using RICE framework."
  }
];

const SKILLS = [
  {
    category: "Product Management",
    items: ["Product Strategy", "Roadmapping", "PRD Writing", "User Research", "JTBD", "RICE/MoSCoW", "Agile (Scrum/Kanban)", "Backlog Refinement", "Stakeholder Management", "Go-to-Market", "A/B Testing", "Growth Experimentation", "Retention & Churn", "Competitive Analysis", "Feature Flagging"]
  },
  {
    category: "Data & Analytics",
    items: ["SQL", "KPI Definition", "Funnel Analysis", "Cohort Analysis", "GA4", "Mixpanel", "Data Visualization", "Excel/Google Sheets"]
  },
  {
    category: "AI & Technical",
    items: ["REST API Design", "MySQL", "Vector Databases", "SDLC", "Python", "Java", "Generative AI & NLP", "RAG", "AI Evaluations", "Agentic AI", "System Architecture", "Cloud Computing"]
  },
  {
    category: "Tools",
    items: ["Jira", "Confluence", "Figma", "Miro", "Postman", "GitHub", "Notion", "Google AI Studio", "n8n"]
  }
];

const ProjectCard = ({ project, index }: any) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`bg-dark-surface border border-white/10 p-8 flex flex-col group transition-all duration-500 overflow-hidden h-full ${
        isExpanded ? "border-gold-accent ring-1 ring-gold-accent/20" : "hover:border-gold-accent"
      }`}
    >
      <div className="flex justify-between items-start mb-6">
        <span className="text-gold-accent text-[10px] uppercase tracking-[0.2em] font-bold">{project.category}</span>
        <div className={`p-2 rounded-lg transition-colors ${
          isExpanded ? "bg-gold-accent text-dark-bg" : "bg-white/5 group-hover:bg-gold-accent group-hover:text-dark-bg"
        }`}>
          {project.icon}
        </div>
      </div>

      <div className="flex-grow">
        <h3 className="text-2xl mb-2 font-serif font-bold group-hover:text-gold-accent transition-colors">
          {project.title}
        </h3>
        <div className="text-white/40 text-[11px] uppercase tracking-widest font-bold mb-4">
          {project.company}
        </div>
        
        <p className={`text-text-dim text-sm leading-relaxed mb-6 font-light transition-all duration-300 ${
          isExpanded ? "" : "line-clamp-2"
        }`}>
          {project.description}
        </p>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "circOut" }}
            className="overflow-hidden"
          >
            <div className="pt-6 border-t border-white/5 space-y-6 mt-2">
              <div className="space-y-3">
                <div className="flex gap-4 items-center">
                  <div className="text-[10px] uppercase tracking-tighter font-bold whitespace-nowrap text-white/30">Strategic Impact</div>
                  <div className="h-[1px] bg-white/10 flex-grow" />
                </div>
                <div className="text-xs text-gold-accent font-medium italic pl-2 border-l border-gold-accent/30 lowercase tracking-wide">
                  {project.impact}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {project.prototypes?.map((proto: any, idx: number) => (
                  <a 
                    key={idx}
                    href={proto.url} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 text-[9px] uppercase tracking-[0.2em] text-dark-bg bg-white px-4 py-3 rounded font-black hover:bg-gold-accent transition-all hover:scale-[1.02] active:scale-95"
                  >
                    Launch: {proto.label} <ExternalLink size={12} />
                  </a>
                ))}
                
                {project.caseStudyLink && (
                  <a 
                    href={project.caseStudyLink} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 text-[9px] uppercase tracking-[0.2em] text-text-dim border border-white/10 px-4 py-3 rounded hover:text-white hover:border-gold-accent transition-all font-bold"
                  >
                    View Case Study <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-6 w-full flex items-center justify-center gap-2 py-2 border-t border-white/5 text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 hover:text-gold-accent transition-colors group"
      >
        {isExpanded ? "Collapse Details" : "Explore Project"}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown size={14} />
        </motion.div>
      </button>
    </motion.div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState("Portfolio");
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-gold-accent selection:text-dark-bg font-sans">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gold-accent z-[60] origin-[0%]"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? "bg-dark-bg/80 backdrop-blur-xl border-white/10 py-4 shadow-2xl" 
            : "bg-transparent border-transparent py-8"
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-10">
          <nav className="flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-serif italic text-2xl font-bold tracking-tighter cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Harsh Verma
            </motion.div>
            <ul className="hidden md:flex gap-10">
              {["Portfolio", "Experience", "Skills"].map((item) => (
                <li 
                  key={item}
                  onClick={() => {
                    const id = item.toLowerCase();
                    const element = document.getElementById(id);
                    if (element) {
                      const offset = 100; // Account for fixed header
                      const elementPosition = element.getBoundingClientRect().top;
                      const offsetPosition = elementPosition + window.pageYOffset - offset;
                      window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                      });
                    }
                    setActiveTab(item);
                  }}
                  className={`nav-link cursor-pointer hover:text-gold-accent transition-all duration-300 ${isScrolled ? "text-sm" : "text-md"} ${activeTab === item ? "text-gold-accent font-bold" : "text-text-dim"}`}
                >
                  {item}
                </li>
              ))}
              <li 
                onClick={() => window.open("https://drive.google.com/file/d/17ZfE7aDHiJ_AttDSHpaeaWb5KpG1oiV7/view?usp=drivesdk", "_blank")}
                className={`nav-link cursor-pointer hover:text-gold-accent transition-all duration-300 text-text-dim ${isScrolled ? "text-sm" : "text-md"}`}
              >
                Resume
              </li>
            </ul>
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_#4CAF50] animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest text-[#4CAF50] font-medium">Available</span>
              </div>
              <button 
                className="md:hidden text-white p-2 hover:text-gold-accent transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-dark-bg z-[100] flex flex-col p-10 pt-32 h-screen"
            >
              <button 
                className="absolute top-8 right-10 p-2 text-white hover:text-gold-accent"
                onClick={() => setIsMenuOpen(false)}
              >
                <X size={32} />
              </button>
              
              <ul className="flex flex-col gap-8">
                {["Portfolio", "Experience", "Skills"].map((item) => (
                  <li 
                    key={item}
                    onClick={() => {
                      const id = item.toLowerCase();
                      const element = document.getElementById(id);
                      if (element) {
                        const offset = 100;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: "smooth"
                        });
                      }
                      setActiveTab(item);
                      setIsMenuOpen(false);
                    }}
                    className={`text-4xl font-serif italic ${activeTab === item ? "text-gold-accent" : "text-white"}`}
                  >
                    {item}
                  </li>
                ))}
                <li 
                  onClick={() => {
                    window.open("https://drive.google.com/file/d/17ZfE7aDHiJ_AttDSHpaeaWb5KpG1oiV7/view?usp=drivesdk", "_blank");
                    setIsMenuOpen(false);
                  }}
                  className="text-4xl font-serif italic text-white/40"
                >
                  Resume
                </li>
              </ul>

              <div className="mt-auto flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_#4CAF50] animate-pulse" />
                  <span className="text-xs uppercase tracking-[0.3em] text-[#4CAF50] font-bold">Open for Opportunities</span>
                </div>
                <div className="text-text-dim text-sm font-light flex flex-col gap-1">
                  <span>vermaharsh.1722@gmail.com</span>
                  <span>+91 78793 58252</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div className="max-w-screen-xl mx-auto px-10 pt-32 pb-12 min-h-screen flex flex-col">

        {/* Hero Section */}
        <main className="mt-24 mb-20 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-accent text-sm md:text-md uppercase tracking-[0.4em] font-light mb-6 block">
              Product Manager
            </span>
            <h1 className="font-serif text-6xl md:text-9xl leading-[0.85] mb-10 tracking-tight">
              Elevating Digital <br />
              <span className="italic">Experiences.</span>
            </h1>
            <div className="flex flex-col md:flex-row gap-12 items-start md:items-center">
              <p className="text-text-dim text-lg leading-relaxed max-w-lg pl-8 border-l-2 border-gold-accent">
                Technical PM with 1.5+ years of experience shipping AI-based and fintech solutions. 
                Proven track record driving end-to-end product lifecycle for 100M+ users.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://github.com/harshverma1722" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 border border-white/10 rounded-full hover:border-gold-accent transition-colors"
                >
                  <Github size={20} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/harshverma1722/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 border border-white/10 rounded-full hover:border-gold-accent transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="mailto:vermaharsh.1722@gmail.com" 
                  className="p-3 border border-white/10 rounded-full hover:border-gold-accent transition-colors"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        </main>

        {/* Featured Work Grid */}
        <section id="portfolio" className="flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow">
            <AnimatePresence mode="popLayout">
              {(showAllProjects ? PROJECTS : PROJECTS.slice(0, 3)).map((project, i) => (
                <ProjectCard key={project.title} project={project} index={i} />
              ))}
            </AnimatePresence>
          </div>
          
          {PROJECTS.length > 3 && (
            <div className="flex justify-center">
              <button
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="flex items-center gap-3 px-8 py-4 border border-white/10 rounded-full text-gold-accent text-xs font-bold uppercase tracking-[0.3em] hover:bg-gold-accent hover:text-dark-bg transition-all duration-500 group"
              >
                {showAllProjects ? "Show Fewer Projects" : "View All Case Studies"}
                <motion.div
                  animate={{ rotate: showAllProjects ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={16} />
                </motion.div>
              </button>
            </div>
          )}
        </section>

        {/* Secondary Info */}
        <section className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-white/10 pt-20">
          <div id="experience">
            <h2 className="font-serif text-3xl mb-8 flex items-center gap-3">
              <Briefcase size={20} className="text-gold-accent" /> Experience
            </h2>
            <div className="space-y-8 mb-16">
              {EXPERIENCE.map((exp, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="font-bold text-lg">{exp.role}</h4>
                    <span className="text-[10px] font-mono text-text-dim">{exp.period}</span>
                  </div>
                  <div className="text-gold-accent text-xs font-medium mb-3 uppercase tracking-wider">{exp.company}</div>
                  <p className="text-text-dim text-sm font-light leading-relaxed">{exp.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="font-serif text-3xl mb-8 flex items-center gap-3">
              <GraduationCap size={20} className="text-gold-accent" /> Education
            </h2>
            <div className="space-y-8">
              <div className="group">
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="font-bold text-lg">AI Product Management Cohort (Certificate Program)</h4>
                  <span className="text-[10px] font-mono text-text-dim">Nov 2025 - May 2026</span>
                </div>
                <div className="text-gold-accent text-xs font-medium mb-3 uppercase tracking-wider">HelloPM | Remote</div>
                <p className="text-text-dim text-sm font-light leading-relaxed">
                  Completed intensive training in product discovery, JTBD frameworks, problem framing, success metrics definition, PRD writing, user story mapping, backlog refinement, and Agile delivery (Scrum, Kanban) for AI and SaaS products.
                </p>
              </div>
              <div className="group">
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="font-bold text-lg">B.E. in Information Science and Engineering</h4>
                  <span className="text-[10px] font-mono text-text-dim">Dec 2020 - Jun 2024</span>
                </div>
                <div className="text-gold-accent text-xs font-medium mb-3 uppercase tracking-wider">Visvesvaraya Technological University | Bengaluru, India</div>
                <p className="text-text-dim text-sm font-light leading-relaxed">
                  Graduated with <strong>GPA 8.30/10</strong>; strong foundation in software engineering, databases, algorithms, and product fundamentals.
                </p>
              </div>
            </div>
          </div>
          <div id="skills">
            <h2 className="font-serif text-3xl mb-8 flex items-center gap-3">
              <Sparkles size={20} className="text-gold-accent" /> Competencies
            </h2>
            <div className="space-y-10">
              {SKILLS.map((cat, i) => (
                <div key={i}>
                  <h4 className="text-gold-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-4 flex items-center gap-4">
                    {cat.category}
                    <div className="h-[1px] bg-white/5 flex-grow" />
                  </h4>
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    {cat.items.map((skill, j) => (
                      <span key={j} className="px-4 py-2 bg-dark-surface border border-white/10 rounded-full text-text-dim hover:text-white hover:border-gold-accent transition-all cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-8 border border-white/10 relative overflow-hidden group">
               <div className="absolute inset-0 bg-gold-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 -z-10" />
               <div className="relative z-10 flex flex-col gap-4">
                  <h3 className="text-2xl group-hover:text-dark-bg font-serif transition-colors">Let's build together.</h3>
                  <a 
                    href="mailto:vermaharsh.1722@gmail.com"
                    className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold group-hover:text-dark-bg transition-colors"
                  >
                    Send an Inquiry <ArrowUpRight size={14} />
                  </a>
               </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto pt-20 pb-8 flex flex-row flex-wrap justify-center md:justify-between items-center text-center md:text-left text-text-dim text-[11px] gap-x-12 gap-y-6">
          <div className="font-light tracking-wide leading-loose">
            Based in Bengaluru, India<br />
            +91 78793 58252
          </div>
          <div className="font-serif italic text-xl text-white opacity-20">
            Strategy defines the outcome.
          </div>
          <div className="flex items-center gap-8 uppercase tracking-[0.2em]">
            <span className="opacity-30">© 2026 HV</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
