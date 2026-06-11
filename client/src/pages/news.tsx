import { motion } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const articles = [
  {
    id: 1,
    slug: "new-search-reality-ai-reshaping-google",
    title: "The New Search Reality: How AI Is Reshaping Google Results",
    author: "Shubin Michael",
    date: "May 24, 2026",
    category: "SEO & Local Search",
    readTime: "5 min read",
    excerpt:
      "Google has started pulling information directly from business social media posts and displaying it inside search results. Here's what local businesses need to know.",
    content: [
      {
        type: "part",
        label: "Part 1",
      },
      {
        type: "heading",
        text: "Google Is Quietly Changing How Businesses Show Up in Search",
      },
      {
        type: "paragraph",
        text: "There's a new update happening in Google Maps and Google Search that local businesses should be paying attention to.",
      },
      {
        type: "paragraph",
        text: "Google has started pulling information directly from business social media posts and displaying it inside search results.",
      },
      {
        type: "paragraph",
        text: "You may start seeing little tags like:",
      },
      {
        type: "bullets",
        items: ['"Today: event"', '"Tonight: event"', '"This week: special"'],
      },
      {
        type: "paragraph",
        text: "These appear directly in search results and on your Google Business Profile listing.",
      },
      {
        type: "paragraph",
        text: "At first glance it seems small. But it changes something important:",
      },
      {
        type: "callout",
        text: "Your social media activity can now influence how your business appears in Google search.",
      },
      {
        type: "paragraph",
        text: "Your customers aren't just searching anymore. They're making a split-second decision about which business looks active, trustworthy, and relevant.",
      },
      {
        type: "paragraph",
        text: 'And when Google highlights something like "Today: event", it instantly signals:',
      },
      {
        type: "bullets",
        items: [
          "This business is active",
          "Something is happening right now",
          "People are engaging with them",
        ],
      },
      {
        type: "paragraph",
        text: "That tiny signal can be the difference between someone scrolling past… or clicking your listing.",
      },
      {
        type: "callout",
        text: "And that means your social media is no longer just about branding. It's becoming part of your Google visibility system.",
      },
      {
        type: "heading",
        text: "The New Search Reality: How AI Is Reshaping Google Results",
      },
      {
        type: "paragraph",
        text: "When someone searches on Google Search or opens Google Maps, they usually see multiple businesses offering the same thing.",
      },
      {
        type: "bullets",
        items: ["Plumbers.", "Salons.", "Restaurants.", "Contractors."],
      },
      {
        type: "paragraph",
        text: "Most of them look similar. So how does someone decide which one to click? They look for signals of trust and activity.",
      },
      {
        type: "paragraph",
        text: "When Google surfaces something from your social media like:",
      },
      {
        type: "bullets",
        items: ['"Today: event"', '"New special"', '"Limited-time offer"'],
      },
      {
        type: "paragraph",
        text: "it creates instant momentum in the customer's mind. They subconsciously think:",
      },
      {
        type: "quote",
        items: [
          '"Okay, they\'re active."',
          '"This looks legit."',
          '"They\'re actually operating right now."',
          '"I should check them out."',
        ],
      },
      {
        type: "paragraph",
        text: "This is where AI inside Google's search ecosystem starts playing a role. Google's systems are constantly analyzing signals from across the web — including social platforms like Facebook and Instagram — to understand which businesses are real, active, and relevant.",
      },
      {
        type: "callout",
        text: "That means your social content isn't just for followers anymore. It's becoming data that Google uses to evaluate your business.",
      },
      {
        type: "heading",
        text: "3 Simple Things Local Businesses Should Do Right Now",
      },
      {
        type: "paragraph",
        text: "If you run a local business, this update is actually good news. You don't need a perfect content strategy or daily posting. You just need consistent signals that your business is active.",
      },
      {
        type: "paragraph",
        text: "Here are three simple things you can do this week.",
      },
      {
        type: "numbered",
        items: [
          {
            title: "Connect your social profiles",
            body: "Inside your Google Business Profile, make sure your social accounts are linked. Especially Facebook and Instagram. This helps Google understand that those profiles represent your business.",
          },
          {
            title: "Post something Google can actually use",
            body: "It doesn't need to be perfectly curated. Simple posts work great — an upcoming event, a limited-time special, a reminder to book, behind-the-scenes from today's work, new inventory or seasonal services, or a quick customer win. These types of posts create fresh signals that Google can pull into search results.",
          },
          {
            title: "Stay consistent",
            body: "You don't need to post daily. Even once a week helps. Consistency shows that your business is active, operating, and serving customers. And that's exactly the type of signal Google wants to highlight.",
          },
        ],
      },
    ],
  },
];

function ArticleCard({ article, onClick }: { article: typeof articles[0]; onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group cursor-pointer border border-border rounded-sm overflow-hidden bg-card hover:border-[#8b0000]/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
      onClick={onClick}
    >
      <div className="p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#8b0000]">
            {article.category}
          </span>
          <span className="text-muted-foreground/40">·</span>
          <span className="text-xs text-muted-foreground">{article.readTime}</span>
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-black tracking-tight leading-tight mb-4 group-hover:text-[#8b0000] transition-colors">
          {article.title}
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">{article.excerpt}</p>
        <div className="flex items-center justify-between pt-6 border-t border-border">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span className="font-medium">{article.author}</span>
            </div>
            <span className="text-muted-foreground/40">·</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{article.date}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[#8b0000] text-sm font-bold group-hover:gap-2 transition-all">
            Read <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ArticleView({ article, onBack }: { article: typeof articles[0]; onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto"
    >
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        data-testid="button-back-articles"
      >
        <ArrowLeft className="w-4 h-4" />
        All Articles
      </button>

      <div className="mb-10">
        <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#8b0000]">
          {article.category}
        </span>
        <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight leading-tight mt-4 mb-6">
          {article.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground pb-8 border-b border-border">
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            <span className="font-semibold text-foreground">{article.author}</span>
          </div>
          <span className="text-muted-foreground/40">·</span>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{article.date}</span>
          </div>
          <span className="text-muted-foreground/40">·</span>
          <span>{article.readTime}</span>
        </div>
      </div>

      <div className="prose-custom space-y-6 text-[1.0625rem] leading-[1.8]">
        {article.content.map((block, i) => {
          if (block.type === "part") {
            return (
              <p key={i} className="text-xs font-bold tracking-[0.3em] uppercase text-[#8b0000]">
                {block.label}
              </p>
            );
          }
          if (block.type === "heading") {
            return (
              <h2 key={i} className="font-display text-2xl md:text-3xl font-black tracking-tight mt-10 mb-2 text-foreground">
                {block.text}
              </h2>
            );
          }
          if (block.type === "paragraph") {
            return (
              <p key={i} className="text-muted-foreground">
                {block.text}
              </p>
            );
          }
          if (block.type === "callout") {
            return (
              <div key={i} className="border-l-4 border-[#8b0000] pl-5 py-1 my-6">
                <p className="font-semibold text-foreground text-lg leading-snug">{block.text}</p>
              </div>
            );
          }
          if (block.type === "bullets" && block.items) {
            return (
              <ul key={i} className="space-y-2 pl-1">
                {block.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#8b0000] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            );
          }
          if (block.type === "quote" && block.items) {
            return (
              <div key={i} className="bg-card border border-border rounded-sm px-6 py-5 space-y-2">
                {block.items.map((item, j) => (
                  <p key={j} className="text-foreground font-medium italic">{item}</p>
                ))}
              </div>
            );
          }
          if (block.type === "numbered" && block.items) {
            return (
              <ol key={i} className="space-y-6 mt-4">
                {(block.items as { title: string; body: string }[]).map((item, j) => (
                  <li key={j} className="flex gap-5">
                    <div className="flex-shrink-0 w-8 h-8 rounded-sm bg-[#8b0000] flex items-center justify-center text-white font-black text-sm mt-0.5">
                      {j + 1}
                    </div>
                    <div>
                      <p className="font-bold text-foreground mb-1">{item.title}</p>
                      <p className="text-muted-foreground">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            );
          }
          return null;
        })}
      </div>

      <div className="mt-16 pt-8 border-t border-border">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          data-testid="button-back-articles-bottom"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all articles
        </button>
      </div>
    </motion.div>
  );
}

export default function NewsPage() {
  usePageMeta(
    "Articles & News | Digital Marketing & SEO Insights — Branderex",
    "Stay ahead with Branderex insights on digital marketing, local SEO, Meta & Google Ads, and web development. Practical knowledge for business owners.",
    "digital marketing blog, SEO tips, Google Ads insights, Meta ads news, local search, Branderex articles"
  );

  const [openArticle, setOpenArticle] = useState<typeof articles[0] | null>(null);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {openArticle ? (
            <ArticleView article={openArticle} onBack={() => setOpenArticle(null)} />
          ) : (
            <>
              <Link href="/">
                <Button variant="ghost" size="sm" className="mb-8 hover:bg-muted no-default-hover-elevate">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>

              <div className="mb-16">
                <p className="text-[#8b0000] text-xs font-bold tracking-[0.3em] uppercase mb-4">Knowledge</p>
                <h1 className="font-display text-5xl md:text-6xl font-black tracking-tight">
                  Articles & <span className="text-[#8b0000]">News</span>
                </h1>
                <p className="mt-4 text-muted-foreground text-lg max-w-xl">
                  Insights on digital marketing, local SEO, web development, and growing your business online.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {articles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onClick={() => setOpenArticle(article)}
                  />
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
