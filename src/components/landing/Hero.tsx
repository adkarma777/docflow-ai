import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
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
            <Button variant="hero" size="lg" className="text-base px-8 h-12">
              Start for free
              <ArrowRight size={18} />
            </Button>
            <Button variant="hero-outline" size="lg" className="text-base px-8 h-12">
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
              <div className="w-full h-full p-6 flex flex-col gap-4">
                {/* Mock header */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-destructive/60" />
                    <div className="w-3 h-3 rounded-full bg-accent/40" />
                    <div className="w-3 h-3 rounded-full bg-primary/40" />
                  </div>
                  <div className="flex-1 h-6 rounded-md bg-muted/50" />
                </div>
                {/* Mock content */}
                <div className="flex-1 grid grid-cols-4 gap-3">
                  <div className="col-span-1 rounded-lg bg-muted/30 p-3 space-y-2">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className="h-4 rounded bg-muted/50" style={{ width: `${60 + Math.random() * 40}%` }} />
                    ))}
                  </div>
                  <div className="col-span-3 rounded-lg bg-muted/20 p-4 space-y-3">
                    <div className="h-6 w-1/3 rounded bg-primary/20" />
                    <div className="grid grid-cols-3 gap-3">
                      {[1,2,3].map(i => (
                        <div key={i} className="h-24 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border border-border/30" />
                      ))}
                    </div>
                    <div className="h-32 rounded-lg bg-muted/30" />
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
