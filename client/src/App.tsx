import { useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Guarantee from "@/pages/guarantee";
import AiSystems from "@/pages/ai-systems";
import NewsPage from "@/pages/news";
import ReviewsPage from "@/pages/reviews";
import MarketingPage from "@/pages/marketing";
import AboutPage from "@/pages/about";
import { ChatWidget } from "@/components/chat-widget";
import { CookieConsent } from "@/components/cookie-consent";
import { initAnalytics } from "@/lib/analytics";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/guarantee" component={Guarantee} />
      <Route path="/ai-systems" component={AiSystems} />
      <Route path="/news" component={NewsPage} />
      <Route path="/reviews" component={ReviewsPage} />
      <Route path="/marketing" component={MarketingPage} />
      <Route path="/about" component={AboutPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppInner() {
  useEffect(() => { initAnalytics(); }, []);
  return (
    <>
      <Toaster />
      <Router />
      <ChatWidget />
      <CookieConsent />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppInner />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
