import { Link } from "@tanstack/react-router";

import { navLinks, services } from "@/config/content";
import { site } from "@/config/site";

import { PhoneLink } from "./Cta";
import { Logo } from "./Logo";

const linkClass = "text-[0.84rem] text-ink-foreground/85 transition-colors hover:text-teal-bright";
const headingClass = "eyebrow font-sans text-[0.62rem] font-medium text-ink-foreground/80";

export function Footer() {
  return (
    <footer className="bg-ink pb-20 text-ink-foreground md:pb-0">
      <div className="container-site py-14 lg:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo tone="dark" />
            <p className="mt-6 max-w-xs text-[0.82rem] leading-6 text-ink-muted">
              DUI and criminal defense for people facing charges in {site.location.regionWithState}.
            </p>
          </div>

          <div>
            <h2 className={headingClass}>{site.location.officeLabel}</h2>
            <address className="mt-5 text-[0.84rem] not-italic leading-7 text-ink-foreground/85">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.state} {site.address.zip}
            </address>
            <PhoneLink
              location="footer"
              variant="textLight"
              icon={false}
              className="mt-4 border-transparent pb-0 text-[1.3rem] font-semibold hover:border-teal-bright"
            />
          </div>

          <nav aria-label="Footer">
            <h2 className={headingClass}>Explore</h2>
            <ul className="mt-5 space-y-3.5">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link to="/" hash={item.hash} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/attorneys" className={linkClass}>
                  Attorney Biographies
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="DUI practice areas">
            <h2 className={headingClass}>DUI Practice Areas</h2>
            <ul className="mt-5 space-y-3.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link to="/" hash={service.id} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className={headingClass}>Legal</h2>
            <ul className="mt-5 space-y-3.5">
              <li>
                <Link to="/privacy-policy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className={linkClass}>
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" hash="privacy-choices" className={linkClass}>
                  Privacy Choices
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" hash="attorney-advertising" className={linkClass}>
                  Attorney Advertising
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-12 border-t border-ink-border pt-8 text-[0.76rem] leading-6 text-ink-muted">
          <strong className="font-semibold text-ink-foreground">Attorney Advertising.</strong> This website provides
          general information, not legal advice. Submitting a form or contacting {site.firmName} does not create an
          attorney-client relationship or guarantee representation. Representation begins only after the firm agrees in
          writing. No outcome is guaranteed. Do not send confidential or sensitive information before an attorney-client
          relationship is established.
        </p>

        <p className="mt-8 border-t border-ink-border pt-6 text-[0.72rem] text-ink-muted">
          © {new Date().getFullYear()} {site.firmName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
