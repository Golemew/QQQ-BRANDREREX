import { motion } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Cpu, HelpCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function AiSystems() {
  usePageMeta(
    "AI Systems | Coming Soon — Branderex",
    "Branderex is engineering AI systems and LLM integrations to bring algorithmic intelligence to your digital ecosystem. Coming soon.",
    "AI systems, LLM integration, AI digital agency, Branderex AI, artificial intelligence web solutions"
  );

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <div className="w-20 h-20 bg-primary/10 flex items-center justify-center mx-auto mb-8 rounded-full">
          <Cpu className="w-10 h-10 text-primary" />
        </div>
        
        <h1 className="font-display text-4xl md:text-6xl font-black tracking-tight mb-4">
          AI Systems
        </h1>
        
        <div className="flex items-center justify-center gap-3 mb-8">
          <HelpCircle className="w-6 h-6 text-purple-400" />
          <span className="text-xl md:text-2xl font-bold uppercase tracking-widest text-purple-400">
            Coming Soon
          </span>
        </div>
        
        <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
          We are currently engineering high-performance AI systems and LLM integrations. 
          Our future-proof solutions will bring algorithmic intelligence to your digital ecosystem.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="min-w-[180px] bg-purple-600 border-purple-600 text-white" asChild>
            <Link href="/#contact">
              Notify Me
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="min-w-[180px]" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
