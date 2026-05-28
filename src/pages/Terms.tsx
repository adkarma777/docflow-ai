import { Link } from "react-router-dom";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-3xl py-20">
        <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 inline-block">
          ← Back to Home
        </Link>
        <h1 className="font-display text-4xl font-bold text-gradient mb-2">Terms of Service</h1>
        <p className="text-muted-foreground mb-12">Last updated: May 2026</p>

        <div className="space-y-10 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using Soar Scribe Studio, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">2. Use of Service</h2>
            <p>You may use our service only for lawful purposes and in accordance with these terms. You agree not to use the service in any way that could damage, disable, or impair the service or interfere with other users.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">3. Account Responsibilities</h2>
            <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. Notify us immediately of any unauthorized use of your account.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">4. Intellectual Property</h2>
            <p>The service and its original content, features, and functionality are owned by Soar Scribe Studio and are protected by international copyright, trademark, and other intellectual property laws.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">5. Subscription & Billing</h2>
            <p>Paid plans are billed in advance on a monthly or annual basis. Refunds are provided at our discretion within 14 days of the billing date if the service has not been substantially used.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">6. Termination</h2>
            <p>We reserve the right to terminate or suspend your account at our sole discretion, without notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">7. Contact Us</h2>
            <p>If you have questions about these Terms, please contact us at <span className="text-foreground">legal@soarscribe.com</span>.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
