import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";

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

const reviewImages = [
  { src: review1, rotation: -1.5, scale: 1 },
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

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export default function ReviewsPage() {
  usePageMeta(
    "Client Reviews | Real Results from Real Businesses — Branderex",
    "See what business owners say about working with Branderex. Real client review screenshots covering web design, marketing campaigns, and digital growth results.",
    "Branderex reviews, client testimonials, digital agency reviews, marketing results, web design reviews"
  );

  return (
    <div className="min-h-screen bg-[#f8f7f5]">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-white border border-gray-200 text-sm text-gray-500 font-medium" data-testid="badge-reviews">
              <Star className="w-4 h-4 text-[#8b0000]" />
              Client Reviews
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] text-gray-900" data-testid="text-reviews-title">
              What Our Clients Say
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-gray-500 leading-relaxed" data-testid="text-reviews-subtitle">
              Real feedback from real clients. These are screenshots of reviews shared by business owners we have worked with.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-3 gap-5">
          {reviewImages.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: review.rotation }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div
                className="bg-white border border-gray-200 rounded-md p-2 shadow-sm"
                data-testid={`card-review-${index}`}
              >
                <img
                  src={review.src}
                  alt={`Client review ${index + 1}`}
                  className="w-full h-auto rounded-sm"
                  loading="lazy"
                  data-testid={`img-review-${index}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-gray-500 text-sm"
            data-testid="text-reviews-cta"
          >
            Ready to become our next success story?
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Button size="lg" className="bg-[#8b0000] hover:bg-[#a50000] border-[#8b0000] text-white" asChild data-testid="button-reviews-contact">
              <Link href="/#contact">Start a Project</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
