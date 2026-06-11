import { useEffect } from "react";
import { motion } from "framer-motion";
import { trackEvent } from "@/lib/analytics";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Code2, Server, Megaphone, ArrowRight, CheckCircle2, Zap, Shield, TrendingUp, Award, Clock, Handshake, Trophy, Star, Medal, Smartphone, Cpu, Video, Mail, Sparkles, Target, BarChart3, Globe2, Calendar, Send } from "lucide-react";
import { SiWhatsapp, SiMeta, SiGoogleads, SiOpenai, SiGooglemaps, SiTwilio, SiTrustpilot, SiFacebook } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

import review1 from "@assets/image_1772616295279.png";
import review2 from "@assets/image_1772616320905.png";
import review3 from "@assets/image_1772616333133.png";
import review4 from "@assets/image_1772616556689.png";
import review5 from "@assets/image_1772616617551.png";
import review6 from "@assets/image_1772619350611.png";
import review7 from "@assets/image_1772619943502.png";
import review8 from "@assets/image_1772619972836.png";
import review9 from "@assets/image_1772620010341.png";
import review10 from "@assets/image_1772620050500.png";
import review11 from "@assets/image_1772620097196.png";
import review12 from "@assets/image_1772620121318.png";
import review13 from "@assets/image_1772620176087.png";
import founderPhoto from "@assets/image_1772621628301.png";
import portfolioTaqueria from "@assets/screenshots/taqueriamorachinohills_com.png";
import portfolioOmars from "@assets/screenshots/omarsbarbershopanaheim_com.png";
import portfolioVip from "@assets/screenshots/vipwindowtintpomona_com.png";
import portfolioDrywallers from "@assets/screenshots/pro-drywallers_replit_app.png";
import portfolioGoCleanCar from "@assets/screenshots/go-clean-car-website_replit_app.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black"
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="hover:opacity-80 transition-opacity inline-flex flex-col leading-none" data-testid="link-logo">
          <span className="font-display text-3xl md:text-4xl font-black tracking-tight text-foreground">Branderex</span>
          <span className="text-[9px] md:text-[11px] text-white/50 font-medium tracking-[0.35em] uppercase font-display self-end">web solutions</span>
        </Link>
        <div className="hidden md:flex items-center gap-4">
          <a href="#marketing" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-marketing">
            Marketing
          </a>
          <a href="#solutions" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-solutions">
            Solutions
          </a>
          <a href="#reviews" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-reviews">
            Reviews
          </a>
          <Link href="/ai-systems" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-ai-systems">
            AI Systems
          </Link>
          <Link href="/news" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-news">
            Articles & News
          </Link>
        </div>
        <Button size="sm" className="bg-[#8b0000] hover:bg-[#a50000] border-[#8b0000] text-white font-semibold shadow-md hover:shadow-lg transition-all tracking-widest" asChild data-testid="button-text-us">
          <a href="#contact" className="flex items-center justify-center gap-2" onClick={() => trackEvent("schedule_meeting_click", { location: "header" })}>
            <span>CONTACT US</span>
          </a>
        </Button>
      </nav>
    </motion.header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden bg-background">
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="flex w-fit whitespace-nowrap text-[60rem] md:text-[80rem] lg:text-[100rem] font-black uppercase tracking-tighter text-foreground"
        >
          <div className="flex gap-20 pr-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>Branderex.com</span>
            ))}
          </div>
          <div className="flex gap-20 pr-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>Branderex.com</span>
            ))}
          </div>
        </motion.div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="flex flex-col items-center"
        >
          <motion.h1 
            variants={fadeInUp}
            className="font-display text-[clamp(1.1rem,5.8vw,5.2rem)] md:text-[clamp(1.1rem,4.5vw,5.2rem)] font-extrabold tracking-[0.03em] leading-none text-white whitespace-nowrap mt-16 md:mt-24 uppercase"
            data-testid="text-hero-headline"
          >
            YOUR GENERAL GROWTH PARTNER
          </motion.h1>
          
          <motion.div variants={fadeInUp} className="flex justify-center mt-20 md:mt-28">
            <Button size="lg" className="min-w-[220px] px-10 py-7 text-lg font-bold bg-[#8b0000] hover:bg-[#a50000] border-[#8b0000] text-white" asChild data-testid="button-hero-start">
              <a href="#contact" onClick={() => trackEvent("cta_click", { location: "hero", label: "Start a Project" })}>
                Start a Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </motion.div>

          <motion.p 
            variants={fadeInUp}
            className="max-w-4xl mx-auto mt-20 md:mt-28 text-2xl md:text-3xl lg:text-4xl text-white/90 font-semibold leading-snug tracking-tight"
            data-testid="text-hero-subheadline"
          >
            We are here to help you make the web part of your business EXCELLENT with{" "}
            <a href="#solutions" className="text-[#8b0000] font-bold hover:underline transition-all" data-testid="link-hero-solutions">
              Our Solutions
            </a>
          </motion.p>

          <motion.div 
            variants={fadeInUp}
            className="max-w-xl mx-auto mt-10"
          >
            <blockquote className="text-lg md:text-xl text-muted-foreground italic" data-testid="text-hero-quote">
              <span className="text-foreground/90">"The </span>
              <span className="font-black text-white not-italic">EXCELLENCE</span>
              <span className="text-foreground/90"> should be </span>
              <span className="font-script text-2xl md:text-3xl text-foreground not-italic">simple!</span>
              <span className="text-foreground/90">"</span>
              <footer className="mt-3 text-sm text-muted-foreground not-italic">
                (c) — <span className="font-script text-base">Branderex Founder</span>
              </footer>
            </blockquote>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-8">
            <span className="text-xs text-muted-foreground/50 font-medium" data-testid="badge-established">
              Powering Digital Excellence Since 2023
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function MarketingCustomIcon({ className }: { className?: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={className} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="2,24 8,14 13,18 24,5" stroke="currentColor" strokeWidth="2.5" fill="none"/>
      <polyline points="20,5 24,5 24,9" stroke="currentColor" strokeWidth="2" fill="none"/>
      <line x1="2" y1="27" x2="28" y2="27" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
      <line x1="2" y1="5" x2="2" y2="27" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
      <circle cx="8" cy="14" r="1.5" fill="currentColor"/>
      <circle cx="13" cy="18" r="1.5" fill="currentColor"/>
    </svg>
  );
}

function WebsiteCustomIcon({ className }: { className?: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={className} strokeLinecap="round">
      <rect x="1" y="4" width="28" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
      <line x1="1" y1="10" x2="29" y2="10" stroke="currentColor" strokeWidth="1.5" opacity="0.55"/>
      <circle cx="4.5" cy="7" r="1" fill="currentColor" opacity="0.6"/>
      <circle cx="7.5" cy="7" r="1" fill="currentColor" opacity="0.6"/>
      <circle cx="10.5" cy="7" r="1" fill="currentColor" opacity="0.6"/>
      <line x1="5" y1="14.5" x2="25" y2="14.5" stroke="currentColor" strokeWidth="2" opacity="0.5"/>
      <line x1="5" y1="18.5" x2="19" y2="18.5" stroke="currentColor" strokeWidth="1.5" opacity="0.35"/>
      <line x1="11" y1="23" x2="19" y2="23" stroke="currentColor" strokeWidth="2"/>
      <line x1="8" y1="26" x2="22" y2="26" stroke="currentColor" strokeWidth="1.5" opacity="0.45"/>
    </svg>
  );
}

function SEOCustomIcon({ className }: { className?: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={className} strokeLinecap="round">
      <rect x="1" y="1" width="20" height="6" rx="3" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="26.5" cy="4" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="1" y="10" width="28" height="6.5" rx="1.5" fill="currentColor" opacity="0.18"/>
      <rect x="1" y="10" width="3" height="6.5" rx="1" fill="currentColor" opacity="0.9"/>
      <text x="6" y="15.5" fontSize="5.5" fontWeight="900" fill="currentColor" fontFamily="sans-serif">YOU</text>
      <line x1="1" y1="21" x2="24" y2="21" stroke="currentColor" strokeWidth="1.2" opacity="0.35"/>
      <line x1="1" y1="24.5" x2="20" y2="24.5" stroke="currentColor" strokeWidth="1.2" opacity="0.25"/>
    </svg>
  );
}

function AppsCustomIcon({ className }: { className?: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={className} strokeLinecap="round">
      <rect x="8" y="1" width="14" height="28" rx="3" stroke="currentColor" strokeWidth="2"/>
      <line x1="8" y1="6" x2="22" y2="6" stroke="currentColor" strokeWidth="1.5" opacity="0.5"/>
      <line x1="8" y1="24" x2="22" y2="24" stroke="currentColor" strokeWidth="1.5" opacity="0.5"/>
      <rect x="11" y="10" width="4" height="4" rx="1" fill="currentColor" opacity="0.6"/>
      <rect x="16.5" y="10" width="4" height="4" rx="1" fill="currentColor" opacity="0.6"/>
      <rect x="11" y="16" width="4" height="4" rx="1" fill="currentColor" opacity="0.6"/>
      <rect x="16.5" y="16" width="4" height="4" rx="1" fill="currentColor" opacity="0.4"/>
    </svg>
  );
}

function AICustomIcon({ className }: { className?: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={className} strokeLinecap="round">
      <circle cx="15" cy="15" r="5" stroke="currentColor" strokeWidth="2"/>
      <line x1="15" y1="1" x2="15" y2="6" stroke="currentColor" strokeWidth="2"/>
      <line x1="15" y1="24" x2="15" y2="29" stroke="currentColor" strokeWidth="2"/>
      <line x1="1" y1="15" x2="6" y2="15" stroke="currentColor" strokeWidth="2"/>
      <line x1="24" y1="15" x2="29" y2="15" stroke="currentColor" strokeWidth="2"/>
      <line x1="4.5" y1="4.5" x2="8" y2="8" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <line x1="22" y1="22" x2="25.5" y2="25.5" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <line x1="25.5" y1="4.5" x2="22" y2="8" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <line x1="8" y1="22" x2="4.5" y2="25.5" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <circle cx="15" cy="15" r="2" fill="currentColor"/>
    </svg>
  );
}

function DesignCustomIcon({ className }: { className?: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={className} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 24 L18 6 L24 12 L10 26 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
      <line x1="15" y1="9" x2="21" y2="15" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <path d="M4 24 Q1 27 3 28 Q5 29 6 26" stroke="currentColor" strokeWidth="1.5" fill="currentColor" opacity="0.5"/>
      <circle cx="24" cy="7" r="3" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

function AdsCustomIcon({ className }: { className?: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={className} strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="18" width="4" height="11" rx="1.5" fill="currentColor" opacity="0.5"/>
      <rect x="7" y="12" width="4" height="17" rx="1.5" fill="currentColor" opacity="0.7"/>
      <rect x="13" y="6" width="4" height="23" rx="1.5" fill="currentColor" opacity="0.9"/>
      <rect x="19" y="2" width="4" height="27" rx="1.5" fill="currentColor"/>
      <polyline points="2,16 8,10 14,5 24,1" stroke="currentColor" strokeWidth="1.8" fill="none" opacity="0.4"/>
      <circle cx="24" cy="1.5" r="2" fill="currentColor" opacity="0.6"/>
    </svg>
  );
}

function SocialCustomIcon({ className }: { className?: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={className} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="15" cy="6" r="4" stroke="currentColor" strokeWidth="1.8"/>
      <circle cx="4" cy="22" r="4" stroke="currentColor" strokeWidth="1.8"/>
      <circle cx="26" cy="22" r="4" stroke="currentColor" strokeWidth="1.8"/>
      <line x1="11.5" y1="9" x2="6" y2="18.5" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <line x1="18.5" y1="9" x2="23" y2="18.5" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <line x1="8" y1="22" x2="22" y2="22" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
    </svg>
  );
}

function EmailCustomIcon({ className }: { className?: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={className} strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="6" width="28" height="19" rx="3" stroke="currentColor" strokeWidth="1.8"/>
      <polyline points="1,8 15,17 29,8" stroke="currentColor" strokeWidth="1.5" opacity="0.7"/>
      <line x1="1" y1="25" x2="10" y2="16" stroke="currentColor" strokeWidth="1.2" opacity="0.3"/>
      <line x1="29" y1="25" x2="20" y2="16" stroke="currentColor" strokeWidth="1.2" opacity="0.3"/>
    </svg>
  );
}

function Solutions() {
  const pillars = [
    {
      icon: MarketingCustomIcon,
      title: "Full-Handle Marketing Program",
      subtitle: null,
      description: "We handle your entire marketing stack — Meta & Google Ads, SEO, email campaigns, offer refinement, and funnel optimization. One team, complete coverage, measurable growth.",
      features: ["Meta & Google Ads", "SEO", "Email Marketing"],
      isPopular: true,
      color: "text-[#8b0000]",
      bgColor: "bg-[#8b0000]/15",
      link: "/marketing",
      cta: { text: "Get Started", href: "/marketing" },
      secondaryCta: { text: "Learn More", href: "/marketing" },
    },
    {
      icon: WebsiteCustomIcon,
      title: "Website",
      subtitle: null,
      description: "From landing pages to full-scale web applications — we design and build fast, modern websites that look exceptional and perform even better.",
      features: ["Conversion-Focused Design", "Modern Tech Stack", "Performance Optimized"],
      isPopular: false,
      color: "text-[#8b0000]",
      bgColor: "bg-[#8b0000]/15",
      link: null,
      cta: { text: "Get a Quote", href: "#contact" },
      secondaryCta: { text: "See Past Works", href: "#portfolio" },
    },
    {
      icon: SEOCustomIcon,
      title: "SEO",
      subtitle: null,
      description: "Get your business recommended by AI and secure your place on the first lines of search results — so people searching for your service find you first.",
      features: ["AI-Recommended", "First-Page Rankings", "Search Optimized"],
      isPopular: false,
      color: "text-[#8b0000]",
      bgColor: "bg-[#8b0000]/15",
      link: null,
      cta: { text: "Get Found", href: "#contact" },
      secondaryCta: null,
    },
    {
      icon: AdsCustomIcon,
      title: "Meta & Google Ads",
      subtitle: null,
      description: "Paid ad management on Meta and Google — from creative to targeting to budget optimization. We run campaigns that bring real leads, not just clicks.",
      features: ["Meta Ads", "Google Ads", "A/B Testing"],
      isPopular: false,
      color: "text-[#8b0000]",
      bgColor: "bg-[#8b0000]/15",
      link: null,
      cta: { text: "Get Started", href: "#contact" },
      secondaryCta: null,
    },
    {
      icon: SocialCustomIcon,
      title: "Social Media Management",
      subtitle: null,
      description: "Content planning, consistent posting, and community management across your platforms. We grow your presence and keep your audience engaged.",
      features: ["Content Planning", "Community Management", "Platform Growth"],
      isPopular: false,
      color: "text-[#8b0000]",
      bgColor: "bg-[#8b0000]/15",
      link: null,
      cta: { text: "Get Started", href: "#contact" },
      secondaryCta: null,
    },
    {
      icon: AppsCustomIcon,
      title: "Custom System & Mobile Apps Development",
      subtitle: null,
      description: "Bespoke software solutions and native mobile experiences for iOS and Android. Built for reliability, speed, and long-term scalability.",
      features: ["iOS & Android", "Bespoke Software", "Scalable Architecture"],
      isPopular: false,
      color: "text-[#8b0000]",
      bgColor: "bg-[#8b0000]/15",
      link: null,
      cta: { text: "Get a Quote", href: "#contact" },
      secondaryCta: null,
    },
    {
      icon: Cpu,
      title: "AI Agent and System",
      subtitle: null,
      description: "Custom AI agents and LLM integrations. Intelligent automation for your business processes, workflows, and data analysis.",
      features: ["AI Agents", "LLM Integration", "Process Automation"],
      isPopular: false,
      color: "text-[#8b0000]",
      bgColor: "bg-[#8b0000]/15",
      link: null,
      cta: { text: "Explore", href: "/ai-systems" },
      secondaryCta: null,
    },
    {
      icon: EmailCustomIcon,
      title: "Email Marketing",
      subtitle: null,
      description: "Targeted email campaigns, automated sequences, and list growth strategies that nurture leads and turn one-time buyers into loyal repeat clients.",
      features: ["Campaign Automation", "List Growth", "Retention"],
      isPopular: false,
      color: "text-[#8b0000]",
      bgColor: "bg-[#8b0000]/15",
      link: null,
      cta: { text: "Get Started", href: "#contact" },
      secondaryCta: null,
    },
  ];

  return (
    <section id="solutions" className="py-32 md:py-48 bg-[#f8f7f5] text-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-gray-900 uppercase" data-testid="text-solutions-title">
            Our Services
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            most popular services:
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className={`p-8 h-full flex flex-col transition-all duration-300 relative overflow-hidden group cursor-default ${pillar.isPopular ? 'bg-white border-[4px] border-[#8b0000] shadow-2xl hover:shadow-2xl hover:-translate-y-1' : 'bg-white border-[3px] border-gray-400 shadow-lg hover:shadow-2xl hover:-translate-y-1 hover:border-[#8b0000]/40'}`} data-testid={`card-pillar-${index}`}>
                {/* Top accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#8b0000] to-[#cc3333] ${pillar.isPopular ? '' : 'opacity-0 group-hover:opacity-100 transition-opacity duration-300'}`} />

                {pillar.isPopular && (
                  <div className="absolute top-5 right-5">
                    <Badge className="bg-black text-white text-[11px] font-black px-3 py-1 rounded-full border-[2.5px] border-[#FF5C00] shadow-sm" data-testid="badge-popular">
                      🔥 Hot
                    </Badge>
                  </div>
                )}

                <div className={`w-16 h-16 ${pillar.bgColor} border-2 ${pillar.isPopular ? 'border-[#8b0000]/30' : 'border-[#8b0000]/20'} rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-105 transition-transform duration-300`}>
                  <pillar.icon className={`${pillar.color}`} />
                </div>

                <h3 className={`font-display text-lg font-black mb-1 tracking-tight leading-tight ${pillar.isPopular ? 'text-[#8b0000]' : 'text-gray-900'}`} data-testid={`text-pillar-title-${index}`}>
                  {pillar.title}
                </h3>
                {pillar.subtitle && (
                  <p className="text-xs font-bold text-gray-900 mb-3 tracking-wide uppercase">{pillar.subtitle}</p>
                )}
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  {pillar.description}
                </p>
                <ul className="space-y-2.5 mb-6">
                  {pillar.features.map((feature, featureIndex) => (
                    <li key={feature} className="flex items-center gap-2.5 text-sm" data-testid={`feature-${pillar.title.toLowerCase().replace(/\s+/g, '-')}-${featureIndex}`}>
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 bg-[#8b0000]/10">
                        <CheckCircle2 className="w-3 h-3 text-[#8b0000]" />
                      </div>
                      <span className="text-gray-600 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-3">
                  <a
                    href={pillar.cta.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-black text-[#8b0000] border-2 border-[#8b0000] hover:bg-[#8b0000]/8 transition-all duration-200 tracking-widest uppercase"
                    data-testid={`button-cta-${index}`}
                  >
                    GET <ArrowRight className="w-4 h-4" />
                  </a>
                  {pillar.secondaryCta && (
                    <a
                      href={pillar.secondaryCta.href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-500 hover:text-[#8b0000] transition-colors duration-200 underline underline-offset-2"
                      data-testid={`button-secondary-cta-${index}`}
                    >
                      {pillar.secondaryCta.text} <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>


        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 flex justify-center"
        >
          <Button 
            size="lg" 
            className="min-w-[140px] px-8 py-6 text-xl font-black bg-[#8b0000] hover:bg-[#a50000] border-[#8b0000] text-white transition-all duration-300" 
            asChild 
            data-testid="button-solutions-cta"
          >
            <a href="#contact">GET IT</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function Vision() {
  return (
    <section id="vision" className="py-32 md:py-48 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-card border border-border text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-[#8b0000]" />
              Our Vision
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-[1.15]" data-testid="text-vision-title">
              Functionality and Clarity.<br />
              <span className="text-muted-foreground">Built for Algorithms,</span><br />
              Designed for People.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-vision-description">
              Our priorities: Functionality and Clarity. We care about algorithms! For native promotion, we believe structural integrity and keyword placement are paramount. We balance this with "Information Comfort" — ensuring your clients understand your value and convert at high speed.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button className="bg-[#8b0000] hover:bg-[#a50000] border-[#8b0000] text-white" asChild data-testid="button-vision-cta">
                <a href="#contact">
                  Discuss Your Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="p-6 bg-card border-border" data-testid="card-vision-stat-1">
                <div className="text-3xl md:text-4xl font-display font-bold text-[#8b0000] mb-2">3+</div>
                <p className="text-sm text-muted-foreground">Years of Excellence</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="p-6 bg-card border-border" data-testid="card-vision-stat-2">
                <div className="text-3xl md:text-4xl font-display font-bold text-[#8b0000] mb-2">99.9%</div>
                <p className="text-sm text-muted-foreground">Client Satisfaction</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="p-6 bg-card border-border" data-testid="card-vision-stat-3">
                <div className="text-3xl md:text-4xl font-display font-bold text-[#8b0000] mb-2">70+</div>
                <p className="text-sm text-muted-foreground">Projects Delivered</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="p-6 bg-card border-border" data-testid="card-vision-stat-4">
                <div className="text-3xl md:text-4xl font-display font-bold text-[#8b0000] mb-2">24/7</div>
                <p className="text-sm text-muted-foreground">Support Available</p>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TrustBar() {
  const trustItems = [
    { icon: Shield, text: "Established 2023" },
    { icon: CheckCircle2, text: "99.9% Client Success Rate" },
    { icon: TrendingUp, text: "70+ Projects" },
    { icon: Zap, text: "Fast Delivery" },
  ];

  return (
    <section className="py-12 border-y border-border bg-card/50 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="flex w-fit whitespace-nowrap text-[6rem] md:text-[9rem] lg:text-[12rem] font-black uppercase tracking-tighter text-foreground"
        >
          <div className="flex gap-20 pr-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>Branderex.com</span>
            ))}
          </div>
          <div className="flex gap-20 pr-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>Branderex.com</span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          {trustItems.map((item, index) => (
            <div key={item.text} className="flex items-center gap-3 text-center" data-testid={`trust-item-${index}`}>
              <div className="p-2 bg-[#8b0000]/5 border border-[#8b0000]/10">
                <item.icon className="w-5 h-5 text-[#8b0000]" />
              </div>
              <span className="text-sm md:text-base font-medium text-muted-foreground">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function GuaranteeSection() {
  const guarantees = [
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Rigorous quality checks. Polished, production-ready solutions."
    },
    {
      icon: Clock,
      title: "Working Until Satisfaction",
      description: "We don't stop until you're fully satisfied. Revisions included."
    },
    {
      icon: Handshake,
      title: "Long-term Partnership",
      description: "Ongoing support. We stand behind our work for the long haul."
    }
  ];

  return (
    <section id="guarantee" className="py-32 md:py-48 bg-[#f8f7f5] text-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 text-gray-900" data-testid="text-guarantee-title">
            The Branderex <span className="text-[#8b0000]">Guarantee</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            We work until you're satisfied. That's our promise since 2023.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {guarantees.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 bg-white border-gray-200 h-full" data-testid={`card-guarantee-${index}`}>
                <div className="p-3 rounded-md bg-[#8b0000]/10 text-[#8b0000] w-fit mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2 text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12"
        >
          <h3 className="font-display text-xl font-bold text-center mb-6 text-gray-900">Awards & Recognition</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 bg-white border-gray-200 text-center" data-testid="card-award-home-0">
              <Trophy className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
              <h4 className="font-bold text-xs mb-1 text-gray-900">Top Business Partner 2025</h4>
              <p className="text-xs text-gray-500">Digital Growth Summit</p>
            </Card>
            <Card className="p-4 bg-white border-gray-200 text-center" data-testid="card-award-home-1">
              <Star className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
              <h4 className="font-bold text-xs mb-1 text-gray-900">Elite Service Provider</h4>
              <p className="text-xs text-gray-500">Global Business Review 2024</p>
            </Card>
            <Card className="p-4 bg-white border-gray-200 text-center" data-testid="card-award-home-2">
              <Medal className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
              <h4 className="font-bold text-xs mb-1 text-gray-900">Innovation in Analytics</h4>
              <p className="text-xs text-gray-500">Tech Leadership Awards 2022</p>
            </Card>
            <Card className="p-4 bg-white border-gray-200 text-center" data-testid="card-award-home-3">
              <Award className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
              <h4 className="font-bold text-xs mb-1 text-gray-900">Strategic Growth Leader</h4>
              <p className="text-xs text-gray-500">Market Excellence 2020</p>
            </Card>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50" asChild data-testid="button-learn-guarantee">
            <Link href="/guarantee">
              Learn More About Our Guarantee
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function ContactForm() {
  useEffect(() => {
    (function (C: any, A: string, L: string) {
      const p = (a: any, ar: any) => a.q.push(ar);
      const d = C.document;
      C.Cal = C.Cal || function (...args: any[]) {
        const cal = C.Cal;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement("script")).src = A;
          cal.loaded = true;
        }
        if (args[0] === L) {
          const api: any = (...a: any[]) => p(api, a);
          const ns = args[1];
          api.q = api.q || [];
          if (typeof ns === "string") {
            cal.ns[ns] = cal.ns[ns] || api;
            p(cal.ns[ns], args);
            p(cal, [L, ns, args[2]]);
          } else {
            p(cal, args);
          }
          return;
        }
        p(cal, args);
      };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    const Cal = (window as any).Cal;
    Cal("init", "15min", { origin: "https://cal.com" });
    Cal.ns["15min"]("inline", {
      elementOrSelector: "#cal-booking-inline",
      config: { layout: "month_view" },
      calLink: "branderex/15min",
    });
    Cal.ns["15min"]("ui", {
      cssVarsPerTheme: {
        light: { "cal-brand": "#8b0000" },
        dark: { "cal-brand": "#8b0000" },
      },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }, []);

  return (
    <section id="contact" className="py-12 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-16"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-card border border-border text-sm text-muted-foreground">
              <Calendar className="w-4 h-4 text-[#8b0000]" />
              Book a Meeting
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight" data-testid="text-contact-title">
              Let's Build Something<br />
              <span className="text-[#8b0000]">Exceptional</span>
            </h2>

            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4 font-medium">Prefer to reach out directly?</p>
              <div className="flex flex-col gap-3 max-w-[320px]">
                <Button
                  size="lg"
                  className="w-full h-12 bg-[#1a1a1a] hover:bg-[#2d2d2d] text-white font-semibold shadow-md hover:shadow-lg transition-all justify-start px-5"
                  asChild
                  data-testid="button-send-message"
                >
                  <a href="sms:+19295805570" onClick={() => trackEvent("sms_click", { location: "send_message_button" })}>
                    <Send className="w-4 h-4 mr-3 flex-shrink-0" />
                    <span>Send a Message</span>
                    <span className="ml-auto text-white/40 text-xs font-normal">+1 929 580 5570</span>
                  </a>
                </Button>

                <Button
                  size="lg"
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md hover:shadow-lg transition-all justify-start px-5"
                  asChild
                  data-testid="button-whatsapp"
                >
                  <a href="https://wa.me/19295805570" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("whatsapp_click", { location: "contact_section" })}>
                    <SiWhatsapp className="w-4 h-4 mr-3 flex-shrink-0" />
                    <span>Chat on WhatsApp</span>
                    <span className="ml-auto text-white/60 text-xs font-normal">Open app</span>
                  </a>
                </Button>

                <Button
                  size="lg"
                  className="w-full h-12 bg-white hover:bg-gray-50 text-gray-900 font-semibold border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all justify-start px-5"
                  asChild
                  data-testid="button-email-direct"
                >
                  <a href="mailto:marronic833@gmail.com">
                    <Mail className="w-4 h-4 mr-3 flex-shrink-0" />
                    <span>Email Us Directly</span>
                    <span className="ml-auto text-gray-400 text-xs font-normal">24h reply</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div>
            <Card className="overflow-hidden bg-card border-border shadow-lg" data-testid="card-booking">
              <div
                id="cal-booking-inline"
                style={{ width: "100%", height: "660px", overflow: "auto" }}
              />
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-bold">Branderex.com</span>
            <span className="text-muted-foreground text-sm">• Web Solutions Since 2023</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About Us
            </a>
            <a href="#marketing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Marketing
            </a>
            <a href="#solutions" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Solutions
            </a>
            <a href="#reviews" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Reviews
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            &copy; {new Date().getFullYear()} Branderex. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-5 mt-3">
            <a
              href="https://www.trustpilot.com/review/branderex.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
              aria-label="Trustpilot reviews"
              data-testid="link-trustpilot"
            >
              <SiTrustpilot className="w-4 h-4" />
              <span className="text-xs font-medium">Trustpilot</span>
            </a>
            <a
              href="https://clutch.co/profile/branderex"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
              aria-label="Clutch profile"
              data-testid="link-clutch"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 4.5a7.5 7.5 0 1 1 0 15A7.5 7.5 0 0 1 12 4.5zm0 3a4.5 4.5 0 1 0 3.536 7.285l-2.122-2.121A1.5 1.5 0 1 1 12 10.5a1.5 1.5 0 0 1 1.06.44l2.122-2.122A4.481 4.481 0 0 0 12 7.5z"/>
              </svg>
              <span className="text-xs font-medium">Clutch</span>
            </a>
            <a
              href="https://www.facebook.com/branderex/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
              aria-label="Facebook page"
              data-testid="link-facebook-footer"
            >
              <SiFacebook className="w-4 h-4" />
              <span className="text-xs font-medium">Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Marquee() {
  return (
    <div className="py-4 border-y border-border/50 bg-background overflow-hidden flex whitespace-nowrap">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex w-fit whitespace-nowrap text-sm font-bold tracking-widest text-foreground/50 uppercase"
      >
        <div className="flex gap-8 pr-8">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i}>Branderex.com</span>
          ))}
        </div>
        <div className="flex gap-8 pr-8">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i}>Branderex.com</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="py-4 border-y border-border/50 bg-card/20 overflow-hidden select-none pointer-events-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="flex w-fit whitespace-nowrap text-xs font-bold uppercase tracking-widest text-muted-foreground/80"
      >
        <div className="flex gap-12 pr-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i}>Branderex.com</span>
          ))}
        </div>
        <div className="flex gap-12 pr-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i}>Branderex.com</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

const marketingReviewImages = [
  { src: review1, rotation: -2, scale: 1 },
  { src: review2, rotation: 1.5, scale: 1.05 },
  { src: review3, rotation: -1, scale: 0.95 },
];

const reviewImages = [
  { src: review2, rotation: 1.5, scale: 1.05 },
  { src: review3, rotation: -1, scale: 0.95 },
  { src: review4, rotation: 2.5, scale: 1 },
  { src: review5, rotation: -1.5, scale: 1.05 },
  { src: review6, rotation: 0.5, scale: 0.95 },
  { src: review7, rotation: -2.5, scale: 1 },
  { src: review8, rotation: 1, scale: 1.05 },
  { src: review9, rotation: -0.5, scale: 0.95 },
  { src: review10, rotation: 2, scale: 1 },
  { src: review11, rotation: -1.8, scale: 1.05 },
  { src: review12, rotation: 1.2, scale: 0.95 },
  { src: review13, rotation: -0.8, scale: 1 },
];

function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#f8f7f5] text-gray-900">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6" data-testid="text-about-section">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900" data-testid="text-about-title">
              Branderex
            </h2>
            <p className="text-2xl md:text-3xl font-black text-gray-700 tracking-widest uppercase leading-snug" data-testid="text-about-subtitle">
              Why We Do It
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              We help business owners achieve the results they deserve — without the noise. From building and fully managing your <span className="font-bold text-gray-900">marketing</span> strategy to crafting simple, professional <span className="font-bold text-gray-900">design solutions</span> and <span className="font-bold text-gray-900">developing</span> new ways to make your business work smarter — we handle it all, with full transparency and real-time tracking so you stay in control.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe the web part of your business should work for you — attracting clients, building trust, and driving real growth. That's what we do, every single day.
            </p>
            <p className="text-gray-500 leading-relaxed text-sm italic">
              — Alex Brandon, Branderex Founder
            </p>
            <p className="text-gray-400 text-sm">
              Founded in 2023 · 3+ years of excellence · 5 professionals · 70+ projects delivered
            </p>
            <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100" asChild data-testid="button-about-more">
              <Link href="/about">
                Read Our Full Story
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="relative"
            >
              <img
                src={founderPhoto}
                alt="Alex Brandon, Founder of Branderex"
                className="w-64 md:w-72 rounded-xl object-cover aspect-[3/4]"
                data-testid="img-founder-home"
              />
              <p className="mt-3 text-sm text-gray-500 text-center font-medium">
                Alex Brandon, Founder
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const marketingServices = [
  { icon: Sparkles, title: "Ad Content Creation", desc: "AI-powered ad creatives that capture attention" },
  { icon: Target, title: "Meta Campaigns", desc: "Finding the right audience fingerprint" },
  { icon: BarChart3, title: "A/B Testing", desc: "Optimizing for maximum conversions" },
  { icon: Globe2, title: "Multi-Platform Ads", desc: "Facebook & Google Ads combined" },
];

const growthPlanSteps = [
  "Goals clarification",
  "Personal growth analysis for your business",
  "Ads creation",
  "Ad campaigns development",
  "Testing different ad types to choose the most effective one",
  "Running and managing the campaigns",
  "Meeting with you to confirm we are moving in the right direction",
];

const marketingPlatforms = [
  { icon: SiMeta, name: "Meta" },
  { icon: SiGoogleads, name: "Google Ads" },
  { icon: SiOpenai, name: "Sora" },
  { icon: SiGooglemaps, name: "Google Maps" },
  { icon: SiTwilio, name: "Twilio" },
  { icon: TrendingUp, name: "HighLevel" },
];

function MarketingSection() {
  return (
    <section id="marketing" className="py-24 md:py-32 bg-[#1a0000]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4" data-testid="text-marketing-section-title">
            Our Marketing — <span className="text-[#cc3333]">Your Growth</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
            The Branderex marketing program, personally developed with one goal — your success.
          </p>
        </motion.div>

        <div className="relative">
          <div className="flex flex-wrap gap-4 md:gap-5 justify-start" data-testid="marketing-services-grid">
            {marketingServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1 : 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`${index === 0 ? 'w-full sm:w-auto sm:flex-1 sm:max-w-[280px]' : 'w-auto flex-shrink-0'}`}
                style={{ marginTop: index === 1 ? '20px' : index === 3 ? '10px' : '0' }}
              >
                <div
                  className="bg-white/8 border border-white/15 rounded-2xl px-5 py-4 backdrop-blur-sm"
                  data-testid={`card-marketing-inline-${index}`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-[#cc3333]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-4 h-4 text-[#cc3333]" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-white" data-testid={`text-marketing-inline-title-${index}`}>
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-white/50 text-xs leading-relaxed pl-11">{service.desc}</p>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0, rotate: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="w-full sm:w-auto sm:flex-1 sm:max-w-[260px]"
            >
              <a href="#contact" className="block" data-testid="card-marketing-inline-4" onClick={() => trackEvent("consultation_click", { location: "marketing_section" })}>
                <div className="bg-[#8b0000]/40 border border-[#cc3333]/30 rounded-2xl px-5 py-4 backdrop-blur-sm cursor-pointer hover:bg-[#8b0000]/60 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-[#cc3333]/30 rounded-xl flex items-center justify-center flex-shrink-0">
                      <SiWhatsapp className="w-4 h-4 text-[#ff6666]" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-[#ff8888]">
                      Free Consultation
                    </h3>
                    <span className="bg-[#8b0000] text-white text-[10px] font-bold px-2 py-0.5 rounded-lg" data-testid="badge-free-inline">GET</span>
                  </div>
                  <p className="text-white/50 text-xs leading-relaxed pl-11">Tailored strategy for your goals</p>
                </div>
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20"
        >
          <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-black text-white mb-10" data-testid="text-plan-title">
            Let's plan your growth:
          </h3>

          <div className="flex flex-col gap-3 max-w-lg">
            {growthPlanSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <div className="bg-white/8 border border-white/15 rounded-2xl px-5 py-3 flex items-center gap-4" data-testid={`plan-step-${index}`}>
                  <span className="text-[#cc3333] font-bold text-sm flex-shrink-0">{index + 1}.</span>
                  <span className="text-white/80 text-sm">{step}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 text-white/60 text-base md:text-lg leading-relaxed max-w-xl"
            data-testid="text-plan-description"
          >
            Developing the most effective campaigns to show your offer exactly to your target audience and to convert it to sales.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8"
          >
            <a href="#contact" data-testid="button-plan-consultation" onClick={() => trackEvent("consultation_click", { location: "marketing_section_plan" })}>
              <div className="inline-flex items-center gap-3 bg-[#8b0000]/40 border border-[#cc3333]/30 rounded-2xl px-6 py-4 cursor-pointer hover:bg-[#8b0000]/60 transition-colors">
                <Calendar className="w-5 h-5 text-[#ff6666]" />
                <span className="text-white font-semibold text-sm">Get the Free Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#ff6666]" />
              </div>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex flex-wrap items-center gap-8 md:gap-12"
        >
          {marketingPlatforms.map((platform, index) => (
            <div key={platform.name} className="flex items-center gap-3" data-testid={`platform-inline-${index}`}>
              <platform.icon className="w-7 h-7 text-white/40" />
              <span className="text-sm text-white/40 font-medium">{platform.name}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <Button className="bg-[#8b0000] hover:bg-[#6d0000] border-[#8b0000] text-white" asChild data-testid="button-marketing-start-inline">
            <a href="#contact">
              Start a Project
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </Button>
          <Button variant="outline" className="border-white/20 text-white/60 hover:text-white hover:bg-white/5" asChild data-testid="button-marketing-learn-more">
            <Link href="/marketing">
              Learn More
            </Link>
          </Button>
          <a href="#reviews" data-testid="button-see-reviews">
            <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-2xl px-5 py-2 cursor-pointer hover:bg-white/15 transition-colors">
              <Star className="w-4 h-4 text-[#cc3333]" />
              <span className="text-white/60 text-sm font-medium">See the Reviews</span>
            </div>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <h4 className="text-white/40 text-xs uppercase tracking-widest font-bold mb-5">Latest Reviews</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {marketingReviewImages.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: review.rotation }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-white/8 border border-white/15 rounded-2xl p-2" data-testid={`marketing-review-${index}`}>
                  <img src={review.src} alt={`Review ${index + 1}`} className="w-full h-auto rounded-xl" loading="lazy" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-[#f8f7f5]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-white border border-gray-200 text-sm text-gray-500 font-medium mb-6" data-testid="badge-reviews-inline">
            <Star className="w-4 h-4 text-[#8b0000]" />
            Client Reviews
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-gray-900" data-testid="text-reviews-section-title">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-3 gap-2 md:gap-4 lg:gap-5">
          {reviewImages.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: review.rotation }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="bg-white border border-gray-200 rounded-md p-2 shadow-sm" data-testid={`card-review-inline-${index}`}>
                <img
                  src={review.src}
                  alt={`Client review ${index + 1}`}
                  className="w-full h-auto rounded-sm"
                  loading="lazy"
                  data-testid={`img-review-inline-${index}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioSection() {
  const works = [
    {
      image: portfolioTaqueria,
      name: "Taqueria Mora",
      category: "Restaurant",
      url: "https://taqueriamorachinohills.com/",
    },
    {
      image: portfolioOmars,
      name: "Omar's Barbershop",
      category: "Barbershop",
      url: "https://omarsbarbershopanaheim.com/",
    },
    {
      image: portfolioVip,
      name: "VIP Window Tint",
      category: "Auto Service",
      url: "https://vipwindowtintpomona.com/",
    },
    {
      image: portfolioGoCleanCar,
      name: "Go Clean Car",
      category: "Car Wash & Detailing",
      url: "https://go-clean-car-website.replit.app/",
    },
  ];

  return (
    <section id="portfolio" className="py-32 md:py-48 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#8b0000] text-xs font-bold tracking-[0.3em] uppercase mb-4">Our Work</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase" data-testid="text-portfolio-title">
            Some of Our Works
          </h2>
          <p className="text-white/50 text-lg mt-4 max-w-xl">
            Real websites built for real businesses. Each one crafted to convert visitors into customers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {works.map((work, index) => (
            <motion.div
              key={work.name}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
                data-testid={`link-portfolio-${index}`}
              >
                {/* Browser chrome */}
                <div className="bg-[#1a1a1a] px-4 py-2.5 flex items-center gap-2 border-b border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 mx-3">
                    <div className="bg-white/8 rounded text-[10px] text-white/40 px-3 py-0.5 truncate font-mono">
                      {work.url.replace("https://", "").replace(/\/$/, "")}
                    </div>
                  </div>
                </div>
                {/* Screenshot */}
                <div className="overflow-hidden bg-gray-900">
                  <img
                    src={work.image}
                    alt={work.name}
                    className="w-full h-auto object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                    data-testid={`img-portfolio-${index}`}
                  />
                </div>
                {/* Footer */}
                <div className="bg-[#111] px-5 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-white font-bold text-sm">{work.name}</p>
                    <p className="text-white/40 text-xs mt-0.5">{work.category}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[#8b0000] text-xs font-bold group-hover:gap-2 transition-all">
                    Visit <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="mt-16 flex flex-col items-center gap-5 text-center"
        >
          <p className="text-white/40 text-xs tracking-[0.3em] uppercase font-semibold">
            Your business could be next
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 px-10 py-4 border border-white/25 text-white font-bold text-sm tracking-widest uppercase hover:border-white hover:bg-white/5 transition-all duration-300"
            onClick={() => trackEvent("portfolio_cta_click", { location: "portfolio_section" })}
            data-testid="button-portfolio-cta"
          >
            Contact Us to Get Your Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta(
    "Branderex | Full-Handle Marketing, Web Design & SEO Since 2017",
    "Branderex is a full-service digital agency since 2017. We handle Meta & Google Ads, SEO, web design, email marketing, and social media for businesses ready to grow.",
    "digital marketing agency, Meta ads, Google ads, SEO, web design, social media management, email marketing, Branderex"
  );

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "jsonld-org";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Branderex",
      "url": "https://branderex.com",
      "logo": "https://branderex.com/favicon.svg",
      "foundingDate": "2017",
      "description": "Full-service digital agency offering Meta & Google Ads, SEO, web design, email marketing, and social media management.",
      "founder": { "@type": "Person", "name": "Alex Brandon" },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+1-929-580-5570",
        "contactType": "customer service",
        "email": "marronic833@gmail.com"
      },
      "sameAs": [
        "https://www.facebook.com/branderex",
        "https://wa.me/19295805570"
      ]
    });
    if (!document.getElementById("jsonld-org")) {
      document.head.appendChild(script);
    }
    return () => {
      document.getElementById("jsonld-org")?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <MarketingSection />
        <PortfolioSection />
        <Solutions />
        <SectionDivider />
        <ReviewsSection />
        <SectionDivider />
        <ContactForm />
        <SectionDivider />
      </main>
      <Footer />
    </div>
  );
}
