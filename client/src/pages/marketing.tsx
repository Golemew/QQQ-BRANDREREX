import { motion } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ArrowRight, CheckCircle2, Zap, Target, BarChart3, Layers, Globe2, Sparkles, MessageCircle, TrendingUp, Star } from "lucide-react";
import { SiMeta, SiGoogleads, SiOpenai, SiGooglemaps, SiTwilio } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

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

const services = [
  {
    icon: Sparkles,
    title: "Ad Content Creation",
    description: "Using your brand assets and AI-powered tools to craft compelling ad creatives that capture attention and drive engagement across all platforms."
  },
  {
    icon: Target,
    title: "Meta Campaign Management",
    description: "Setting up and running different types of Meta campaigns with various data signals to identify the ideal lead profile — finding the right audience fingerprint and giving Facebook examples to find more leads like them."
  },
  {
    icon: BarChart3,
    title: "Content A/B Testing",
    description: "Creating multiple ad variations to discover which content drives the highest conversion rates, continuously optimizing for maximum return on investment."
  },
  {
    icon: Globe2,
    title: "Multi-Platform Ads",
    description: "Running Facebook and Google Ads for businesses to reach their target audience effectively across multiple channels with unified campaign strategy."
  },
  {
    icon: MessageCircle,
    title: "Free Marketing Strategy Consultation",
    description: "We offer a complimentary consultation to understand your business goals and develop a tailored marketing strategy that aligns with your growth objectives."
  }
];

const platforms = [
  { icon: SiMeta, name: "Meta" },
  { icon: SiGoogleads, name: "Google Ads" },
  { icon: SiOpenai, name: "Sora" },
  { icon: SiGooglemaps, name: "Google Maps" },
  { icon: SiTwilio, name: "Twilio" },
  { icon: TrendingUp, name: "HighLevel" },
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

export default function MarketingPage() {
  usePageMeta(
    "Marketing Services | Meta & Google Ads, SEO, Social Media — Branderex",
    "Branderex marketing services: Meta & Google Ads management, content A/B testing, SEO, multi-platform campaigns, and free strategy consultation. Your growth is our mission.",
    "Meta ads agency, Google ads management, Facebook ads, marketing strategy, ad campaigns, digital marketing services, Branderex marketing"
  );

  return (
    <div className="min-h-screen bg-background">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="flex w-fit whitespace-nowrap text-[40rem] md:text-[60rem] font-black uppercase tracking-tighter text-foreground"
          >
            <div className="flex gap-20 pr-20">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i}>Marketing</span>
              ))}
            </div>
            <div className="flex gap-20 pr-20">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i}>Marketing</span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp}>
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-back-home">
                &larr; Back to Home
              </Link>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-foreground"
              data-testid="text-marketing-title"
            >
              Our Marketing —{" "}
              <span className="text-primary">Your Growth</span>
            </motion.h1>

            <motion.blockquote
              variants={fadeInUp}
              className="max-w-3xl text-xl md:text-2xl lg:text-3xl text-muted-foreground leading-relaxed font-medium"
              data-testid="text-marketing-quote"
            >
              "The most important part of every business is{" "}
              <span className="text-foreground font-bold">Marketing</span>."
              <span className="block mt-2 text-base text-muted-foreground/70">— Branderex Solutions</span>
            </motion.blockquote>

            <motion.p
              variants={fadeInUp}
              className="max-w-2xl text-lg text-muted-foreground leading-relaxed"
              data-testid="text-marketing-intro"
            >
              The Branderex marketing program, personally developed with one goal — your success. We combine data-driven strategies with creative excellence to deliver measurable results for your business.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4" data-testid="text-marketing-services-title">
              Here is what you should know about our marketing service:
            </h2>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-6"
          >
            {services.map((service, index) => (
              <motion.div key={service.title} variants={fadeInUp}>
                <Card
                  className={`p-8 h-full bg-card border-border hover-elevate transition-all duration-300 ${index === services.length - 1 ? "md:col-span-2" : ""}`}
                  data-testid={`card-marketing-service-${index}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="font-display text-xl font-semibold" data-testid={`text-marketing-service-title-${index}`}>
                          {service.title}
                        </h3>
                        {index === 4 && (
                          <Badge variant="secondary" className="text-xs" data-testid="badge-free-consultation">
                            Free
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-10" data-testid="text-plan-title">
              Let's plan your growth:
            </h2>

            <div className="flex flex-col gap-3 max-w-lg">
              {growthPlanSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  <div className="bg-card border border-border rounded-2xl px-5 py-3 flex items-center gap-4" data-testid={`plan-step-${index}`}>
                    <span className="text-primary font-bold text-sm flex-shrink-0">{index + 1}.</span>
                    <span className="text-muted-foreground text-sm">{step}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl"
              data-testid="text-plan-description"
            >
              Developing the most effective campaigns to show your offer exactly to your target audience and to convert it to sales.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 border-y border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight mb-2" data-testid="text-platforms-title">
              Platforms We Work With
            </h3>
            <p className="text-sm text-muted-foreground">
              Leveraging the best tools and platforms for your growth
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center items-center gap-10 md:gap-16"
          >
            {platforms.map((platform, index) => (
              <div key={platform.name} className="flex flex-col items-center gap-3" data-testid={`platform-logo-${index}`}>
                <div className="p-4 bg-card border border-border rounded-md">
                  <platform.icon className="w-8 h-8 text-muted-foreground" />
                </div>
                <span className="text-sm text-muted-foreground font-medium">{platform.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <Card className="p-10 md:p-16 bg-card border-border max-w-3xl mx-auto" data-testid="card-marketing-cta">
              <div className="space-y-6">
                <Zap className="w-10 h-10 text-primary mx-auto" />
                <h3 className="font-display text-2xl md:text-3xl font-black tracking-tight" data-testid="text-cta-title">
                  Ready to Grow Your Business?
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto">
                  Get started with a free marketing strategy consultation. Our team will analyze your current position and create a tailored plan for success.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button size="lg" className="min-w-[180px] bg-[#8b0000] hover:bg-[#a50000] border-[#8b0000] text-white" asChild data-testid="button-marketing-start">
                    <a href="/#contact">
                      Start a Project
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" asChild data-testid="button-other-solutions">
                    <a href="/#solutions">
                      Other Solutions
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <div className="py-20">
      </div>
    </div>
  );
}
