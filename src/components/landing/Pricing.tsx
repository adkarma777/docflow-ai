import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "0",
    description: "Perfect for individuals and small projects.",
    features: ["Up to 3 projects", "5GB storage", "Basic analytics", "Community support"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro",
    price: "29",
    description: "For growing teams that need more power.",
    features: ["Unlimited projects", "100GB storage", "Advanced analytics", "Priority support", "AI automation", "Custom integrations"],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "99",
    description: "For organizations with advanced needs.",
    features: ["Everything in Pro", "Unlimited storage", "SSO & SAML", "Dedicated support", "Custom SLAs", "On-premise option"],
    cta: "Contact Sales",
    featured: false,
  },
];

const Pricing = () => {
  const navigate = useNavigate();

  const ctaHandlers: Record<string, () => void> = {
    "Get Started": () => navigate("/signup"),
    "Start Free Trial": () => navigate("/signup"),
    "Contact Sales": () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }),
  };

  return (
    <section id="pricing" className="py-32 relative">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-primary mb-3 tracking-wider uppercase">Pricing</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Simple, <span className="text-gradient">transparent</span> pricing
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Start free. Scale as you grow. No hidden fees, ever.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-xl border p-6 flex flex-col ${
                plan.featured
                  ? "border-primary/40 bg-card/80 glow-primary relative"
                  : "border-border/50 bg-card/40"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-hero px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="font-display text-lg font-semibold mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold">${plan.price}</span>
                  <span className="text-sm text-muted-foreground">/month</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-secondary-foreground">
                    <Check size={16} className="text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Button variant={plan.featured ? "hero" : "hero-outline"} className="w-full" onClick={ctaHandlers[plan.cta]}>
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
