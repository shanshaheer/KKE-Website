import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        K.K.E & Sons respects your privacy. Information submitted through our contact forms
        is used solely to respond to business enquiries and improve our services.
      </p>
      <p>
        We do not sell personal data to third parties. Contact details may be retained for
        legitimate business communication related to your enquiry.
      </p>
      <p>
        For privacy-related questions, please email{" "}
        <a href="mailto:info@kkeandsons.com" className="text-brand-green font-medium">
          info@kkeandsons.com
        </a>
        .
      </p>
    </LegalLayout>
  );
}

export function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions">
      <p>
        By using this website, you agree to use the content for informational and business
        enquiry purposes only. Product availability, pricing, and specifications are subject
        to confirmation at the time of order.
      </p>
      <p>
        All trademarks, logos, and brand assets of K.K.E & Sons remain the property of the
        company. Unauthorized use is prohibited.
      </p>
      <p>
        These terms may be updated periodically. Continued use of the site constitutes
        acceptance of the revised terms.
      </p>
    </LegalLayout>
  );
}

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-cream/40">
      <div className="section-pad mx-auto max-w-3xl py-16 lg:py-24">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:text-brand-green-dark mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-charcoal">{title}</h1>
        <div className="mt-8 space-y-4 text-brand-muted leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
