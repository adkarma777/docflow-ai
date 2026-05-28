import { Link } from "react-router-dom";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-3xl py-20">
        <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 inline-block">
          ← Back to Home
        </Link>
        <h1 className="font-display text-4xl font-bold text-gradient mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">Last updated: May 2026</p>

        <div className="space-y-10 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">1. Information We Collect</h2>
            <p>We collect information you provide directly to us when you create an account, use our services, or contact us for support. This includes your name, email address, and usage data.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">2. How We Use Your Information</h2>
            <p>We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices, and respond to your comments and questions.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">3. Data Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our platform, subject to confidentiality agreements.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">4. Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">5. Cookies</h2>
            <p>We use cookies and similar tracking technologies to track activity on our service and hold certain information to improve your experience.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">6. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at <span className="text-foreground">privacy@soarscribe.com</span>.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
