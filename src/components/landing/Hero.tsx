import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      
      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]" />

      <div className="container relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary mb-8">
            <Sparkles size={14} />
            Now in Public Beta
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Build faster with
            <br />
            <span className="text-gradient">intelligent tools</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            The all-in-one platform that supercharges your workflow. Ship products 10x faster with AI-powered automation, real-time collaboration, and seamless integrations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="lg" className="text-base px-8 h-12" onClick={() => navigate("/signup")}>
              Start for free
              <ArrowRight size={18} />
            </Button>
            <Button variant="hero-outline" size="lg" className="text-base px-8 h-12" onClick={() => scrollTo("features")}>
              See how it works
            </Button>
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
            No credit card required · Free forever plan available
          </p>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 relative"
        >
          <div className="rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm p-1 shadow-2xl glow-primary">
            <div className="rounded-lg bg-secondary/50 aspect-video flex items-center justify-center overflow-hidden">
              <div className="w-full h-full p-4 flex flex-col gap-3 text-left">
                {/* Mock titlebar */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-destructive/60" />
                    <div className="w-3 h-3 rounded-full bg-accent/40" />
                    <div className="w-3 h-3 rounded-full bg-primary/40" />
                  </div>
                  <div className="flex-1 h-5 rounded-md bg-muted/50 flex items-center px-2">
                    <span className="text-[10px] text-muted-foreground/60">soarscribe.app/editor</span>
                  </div>
                </div>
                {/* Mock editor layout */}
                <div className="flex-1 grid grid-cols-4 gap-3 min-h-0">
                  {/* Sidebar */}
                  <div className="col-span-1 rounded-lg bg-muted/30 p-3 flex flex-col gap-2">
                    <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Documents</p>
                    {["Q1 Blog Post", "Product Launch", "Case Study", "Newsletter #12", "SEO Article"].map((label, i) => (
                      <div key={i} className={`h-5 rounded px-2 flex items-center ${i === 0 ? "bg-primary/20" : "bg-muted/40"}`}>
                        <span className="text-[9px] text-muted-foreground truncate">{label}</span>
                      </div>
                    ))}
                  </div>
                  {/* Editor + AI panel */}
                  <div className="col-span-3 flex gap-3 min-h-0">
                    <div className="flex-1 rounded-lg bg-muted/20 p-3 flex flex-col gap-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-semibold text-foreground/80">Q1 Blog Post</span>
                        <span className="text-[8px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">AI Draft</span>
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-3 w-3/4 rounded bg-foreground/10" />
                        <div className="h-2.5 w-full rounded bg-foreground/6" />
                        <div className="h-2.5 w-5/6 rounded bg-foreground/6" />
                        <div className="h-2.5 w-4/5 rounded bg-foreground/6" />
                        <div className="h-2.5 w-full rounded bg-foreground/6" />
                      </div>
                      <div className="mt-2 space-y-1.5">
                        <div className="h-2.5 w-full rounded bg-foreground/6" />
                        <div className="h-2.5 w-2/3 rounded bg-foreground/6" />
                        <div className="h-2.5 w-full rounded bg-foreground/6" />
                        <div className="h-2.5 w-3/4 rounded bg-foreground/6" />
                      </div>
                    </div>
                    <div className="w-28 rounded-lg bg-gradient-to-b from-primary/10 to-accent/10 border border-primary/20 p-2.5 flex flex-col gap-2">
                      <p className="text-[9px] font-semibold text-primary">AI Suggestions</p>
                      {["Improve tone", "Add CTA", "SEO keywords", "Shorten intro"].map((s, i) => (
                        <div key={i} className="h-5 rounded bg-muted/40 px-1.5 flex items-center">
                          <span className="text-[8px] text-muted-foreground">{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
