import { motion } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Shield, CheckCircle2, ArrowLeft, Award, Clock, Handshake, Star, Trophy, Medal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export default function Guarantee() {
  usePageMeta(
    "Our Guarantee | Quality, Revisions & Long-Term Support — Branderex",
    "Branderex stands behind every project with unlimited revisions, post-launch support, and a commitment to work until you're 100% satisfied. No shortcuts, ever.",
    "Branderex guarantee, web design satisfaction guarantee, agency promise, unlimited revisions, quality assurance"
  );

  const guarantees = [
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Every project undergoes rigorous quality checks. We deliver polished, production-ready solutions that meet the highest standards."
    },
    {
      icon: Clock,
      title: "Working Until Satisfaction",
      description: "We don't consider a project complete until you're fully satisfied. Revisions and refinements are part of our commitment to excellence."
    },
    {
      icon: Handshake,
      title: "Long-term Partnership",
      description: "Our relationship doesn't end at delivery. We provide ongoing support and stand behind our work for the long haul."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="font-display text-xl font-bold tracking-tight" data-testid="link-logo">
            Branderex
          </Link>
          <Button variant="ghost" size="sm" asChild data-testid="button-back-home">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </nav>
      </header>

      <main className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm text-muted-foreground mb-8">
              <Shield className="w-4 h-4 text-primary" />
              Our Promise
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6" data-testid="text-guarantee-title">
              The Branderex<br />
              <span className="text-primary">Guarantee</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Since 2023, we've built our reputation on one simple principle: 
              <span className="text-foreground font-semibold"> we work until you're satisfied</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 mb-16"
          >
            {guarantees.map((item, index) => (
              <Card key={index} className="p-8 bg-card border-border" data-testid={`card-guarantee-${index}`}>
                <div className="flex items-start gap-6">
                  <div className="p-3 rounded-md bg-primary/10 text-primary flex-shrink-0">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="font-display text-2xl font-bold text-center mb-8">Awards & Recognition</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-6 bg-card border-border text-center" data-testid="card-award-0">
                <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold text-sm mb-1">Best Digital Agency</h3>
                <p className="text-xs text-muted-foreground">Web Excellence 2024</p>
              </Card>
              <Card className="p-6 bg-card border-border text-center" data-testid="card-award-1">
                <Star className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold text-sm mb-1">Top Rated Agency</h3>
                <p className="text-xs text-muted-foreground">Clutch 2023</p>
              </Card>
              <Card className="p-6 bg-card border-border text-center" data-testid="card-award-2">
                <Medal className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold text-sm mb-1">Excellence in UX</h3>
                <p className="text-xs text-muted-foreground">Design Awards 2023</p>
              </Card>
              <Card className="p-6 bg-card border-border text-center" data-testid="card-award-3">
                <Award className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold text-sm mb-1">Innovation Leader</h3>
                <p className="text-xs text-muted-foreground">Tech Summit 2022</p>
              </Card>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-card border border-border rounded-md p-8 text-center"
          >
            <h2 className="font-display text-2xl font-bold mb-4">Our Commitment</h2>
            <div className="space-y-3 text-left max-w-xl mx-auto mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Unlimited revisions until you're 100% satisfied</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Transparent communication throughout the project</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Post-launch support and maintenance</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">3+ years of proven excellence since 2023</span>
              </div>
            </div>
            <Button size="lg" asChild data-testid="button-start-project">
              <Link href="/#contact">
                Start Your Project
              </Link>
            </Button>
          </motion.div>
        </div>
      </main>

      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-muted-foreground">
          <span className="font-display font-bold text-foreground">Branderex.com</span> • Web Solutions Since 2023
        </div>
      </footer>
    </div>
  );
}
