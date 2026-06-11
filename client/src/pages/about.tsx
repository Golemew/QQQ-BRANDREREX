import { motion } from "framer-motion";
import { ArrowRight, Users, Calendar, Briefcase, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import founderPhoto from "@assets/image_1772621628301.png";
import { usePageMeta } from "@/hooks/use-page-meta";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export default function AboutPage() {
  usePageMeta(
    "About Branderex | Our Story, Team & Values",
    "Learn about Branderex — founded by Alex Brandon in 2017, built on a mission to deliver simple, powerful digital solutions. Meet the team behind 4,000+ client projects.",
    "about Branderex, digital agency story, Alex Brandon founder, web solutions team, agency history"
  );

  return (
    <div className="min-h-screen bg-[#f8f7f5] text-gray-900">
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-gray-900 mb-2"
            data-testid="text-about-page-title"
          >
            Branderex:
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-500 tracking-tight"
            data-testid="text-about-page-subtitle"
          >
            What We do and Why
          </motion.p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto space-y-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div className="space-y-6" data-testid="text-founder-story-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-white border border-gray-200 text-sm text-gray-500">
                <Calendar className="w-4 h-4 text-[#8b0000]" />
                The Beginning
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
                How It All Started
              </h2>
              <p className="text-gray-600 leading-relaxed">
                In 2023, Alex Brandon founded Branderex as a small marketing agency with a clear mission: helping business owners build effective websites and engaging business blogs. What started as a one-person operation driven by passion for digital excellence quickly began to attract clients who valued quality craftsmanship and genuine results.
              </p>
              <p className="text-gray-600 leading-relaxed">
                From the very first project, the focus was always on delivering real value — not just beautiful designs, but solutions that actually helped businesses grow and connect with their customers online.
              </p>
            </div>
            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <img
                  src={founderPhoto}
                  alt="Alex Brandon, Founder of Branderex"
                  className="w-72 md:w-80 rounded-md object-cover aspect-[3/4]"
                  data-testid="img-founder"
                />
                <p className="mt-3 text-sm text-gray-500 text-center font-medium">
                  Alex Brandon, Founder
                </p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div className="flex justify-center md:order-1 order-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-72 md:w-80 aspect-square bg-white border border-gray-200 rounded-md flex items-center justify-center"
              >
                <div className="text-center space-y-4 p-6">
                  <Briefcase className="w-16 h-16 text-[#8b0000] mx-auto" />
                  <div className="font-display text-4xl font-bold text-[#8b0000]">3</div>
                  <p className="text-gray-500 text-sm">Full-time team members in the early days</p>
                </div>
              </motion.div>
            </div>
            <div className="space-y-6 md:order-2 order-1" data-testid="text-founder-story-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-white border border-gray-200 text-sm text-gray-500">
                <Briefcase className="w-4 h-4 text-[#8b0000]" />
                Growth
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
                Building the Team
              </h2>
              <p className="text-gray-600 leading-relaxed">
                As the client base expanded and projects grew in complexity, so did the team. Branderex grew to three full-time team members, each bringing specialized expertise in design, development, and digital marketing. This core team established the high standards and collaborative culture that define the company to this day.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Every hire was intentional — professionals who shared the same commitment to excellence and client satisfaction that Alex envisioned from day one.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div className="space-y-6" data-testid="text-founder-story-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-white border border-gray-200 text-sm text-gray-500">
                <CheckCircle2 className="w-4 h-4 text-[#8b0000]" />
                Evolution
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
                A Comprehensive Web Solution
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Over the years, Branderex evolved from a small marketing agency into a comprehensive web solutions service. Today, the company helps hundreds of business owners attract clients using the latest and most effective digital strategies — from custom website development and hosting to advanced marketing campaigns and AI-powered systems.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The journey from a modest startup to a trusted digital partner is a testament to the team's relentless pursuit of excellence and their genuine care for every client's success.
              </p>
            </div>
            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-72 md:w-80 aspect-square bg-white border border-gray-200 rounded-md flex items-center justify-center"
              >
                <div className="text-center space-y-4 p-6">
                  <CheckCircle2 className="w-16 h-16 text-[#8b0000] mx-auto" />
                  <div className="font-display text-4xl font-bold text-[#8b0000]">70+</div>
                  <p className="text-gray-500 text-sm">Projects delivered for businesses worldwide</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div className="flex justify-center md:order-1 order-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full max-w-sm"
              >
                <div className="aspect-[4/3] bg-white border border-gray-200 rounded-md flex items-center justify-center">
                  <div className="text-center space-y-3 p-6">
                    <Users className="w-20 h-20 text-[#8b0000] mx-auto" />
                    <div className="font-display text-5xl font-bold text-[#8b0000]">5</div>
                    <p className="text-gray-500 text-sm font-medium">Full-Time Professionals</p>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="space-y-6 md:order-2 order-1" data-testid="text-team-section">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-white border border-gray-200 text-sm text-gray-500">
                <Users className="w-4 h-4 text-[#8b0000]" />
                Our Team
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
                A Team Built for Excellence
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Today, Branderex is powered by 5 full-time team members distributed across all departments — development, design, marketing, project management, and client support. This structure ensures that every project is delivered on time and to the highest standard.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Each team member is an experienced professional with deep expertise in their field. Together, they bring a diverse set of skills and perspectives that allow Branderex to tackle any challenge and deliver solutions that truly make a difference for our clients.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-sm text-gray-400 italic"
            data-testid="text-about-quote"
          >
            <span className="font-script text-base text-gray-500">"The </span>
            <span className="font-bold text-sm text-gray-700">EXCELLENCE</span>
            <span className="font-script text-base text-gray-500"> should be </span>
            <span className="font-bold text-sm text-gray-700">simple!</span>
            <span className="font-script text-base text-gray-500">"</span>
            <span className="text-xs ml-2 text-gray-400">(c) — Branderex Founder</span>
          </motion.p>
        </div>
      </section>

      <section className="py-12 px-6 pb-20">
        <div className="max-w-5xl mx-auto flex justify-center">
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100" asChild data-testid="button-back-home">
            <Link href="/">
              Back to Home
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}