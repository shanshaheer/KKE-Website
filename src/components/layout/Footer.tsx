import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { COMPANY, NAV_LINKS, logoImg } from "../../lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-white">
      <div className="section-pad mx-auto max-w-7xl py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src={logoImg}
              alt="K.K.E & Sons"
              className="h-20 w-auto sm:h-24 object-contain"
            />
            <p className="mt-5 text-sm leading-relaxed text-white/65 max-w-sm">
              {COMPANY.legalName} — {COMPANY.years} years of trusted banana wholesale from
              A.U.W.M Market, Maradu, Kochi.
            </p>
            <p className="mt-4 font-display text-3xl font-bold text-brand-green tabular-nums">
              {COMPANY.years}
              <span className="ml-2 text-sm font-medium tracking-normal text-white/50 align-middle">
                years of excellence
              </span>
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wide uppercase text-white/40 mb-4">
              Navigate
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 hover:text-brand-green-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide uppercase text-white/40 mb-4">
              Business
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>Banana Merchant &amp; Wholesale</li>
              <li>Banana Chips Manufacturing</li>
              <li>Bulk &amp; Retail Supply</li>
              <li>Custom Packaging</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide uppercase text-white/40 mb-4">
              Visit
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-brand-green-light" />
                <span>
                  {COMPANY.address}
                  <span className="block text-white/45 mt-1">{COMPANY.addressLine2}</span>
                </span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-brand-green-light" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/45">
            © {year} {COMPANY.name}. All rights reserved. · Est. {COMPANY.since}
          </p>
          <div className="flex gap-6 text-sm text-white/45">
            <Link to="/privacy" className="hover:text-brand-green-light transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-brand-green-light transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
