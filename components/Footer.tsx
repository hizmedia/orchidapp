import Image from "next/image";
import Reveal from "@/components/Reveal";
import Spotlight from "@/components/Spotlight";
import RevealObserver from "@/components/RevealObserver";

const QUICK_LINKS = ["Platform", "Security", "SQM & Lexcel", "FAQ", "About", "Book a demo"];

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M14 8.5h-1.5A2 2 0 0 0 10.5 10.5V12M9 12h4.5M12.25 12v6.5" />
    </svg>
  );
}

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path d="M8 10.5v6M8 7.5v.01M11.5 16.5v-3.5a2.5 2.5 0 0 1 5 0v3.5M11.5 10.5v6" />
    </svg>
  );
}

export default function Footer() {
  return (
    <section id="footer" className="border-t border-on-dark/10 bg-primary">
      <Spotlight className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
        <Reveal>
        <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold eyebrow-line">
          08 &middot; Footer
        </span>

        <h2 className="mt-4 font-display text-[clamp(32px,5vw,56px)] font-semibold tracking-tight text-on-dark">
          Everything, in one place.
        </h2>

        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-on-dark/70">
          Links, contact details and the company facts a solicitor looks for
          before they book a demo, in the same navy footer that closes every page.
        </p>
        </Reveal>

        <div className="mt-10 grid gap-10 border-t border-on-dark/10 pt-10 lg:grid-cols-[1.1fr_0.8fr_1fr_1.2fr]">
          {/* BRAND + SOCIAL */}
          <Reveal>
            <div className="flex items-center gap-3">
              <Image
                src="/orchid/orchid-symbol.png"
                alt=""
                width={56}
                height={56}
                className="h-14 w-14"
              />
              <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-on-dark">Orchid AI</span>
            </div>
            <p className="mt-4 font-sans text-sm leading-relaxed text-on-dark/70">
              Case management, CRM and compliance for UK criminal defence firms.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.linkedin.com/company/orchid-crm-ai/"
                aria-label="Orchid AI on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-on-dark/20 text-on-dark transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/orchidcrm.ai/"
                aria-label="Orchid AI on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-on-dark/20 text-on-dark transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61592450840102"
                aria-label="Orchid AI on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-on-dark/20 text-on-dark transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          {/* QUICK LINKS */}
          <Reveal delay={80}>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-gold">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="link-draw font-sans text-sm text-on-dark/70 transition-colors duration-200 hover:text-gold"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* CONTACT */}
          <Reveal delay={160}>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-gold">
              Contact
            </p>
            <a
              href="mailto:info@orchidcrm.ai"
              className="mt-4 block font-sans text-sm font-bold text-on-dark transition-colors duration-200 hover:text-gold"
            >
              info@orchidcrm.ai
            </a>
            <p className="mt-3 font-sans text-sm leading-relaxed text-on-dark/70">
              A landline or office number goes here: firms expect one.
            </p>
          </Reveal>

          {/* COMPANY FACTS */}
          <Reveal delay={240}>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-gold">
              Company
            </p>
            <dl className="mt-4 space-y-2 font-sans text-sm text-on-dark/70">
              <div className="flex justify-between gap-4 border-b border-on-dark/10 pb-2"><dt>Company</dt><dd className="text-on-dark">Orchid AI Ltd</dd></div>
              <div className="flex justify-between gap-4 border-b border-on-dark/10 pb-2"><dt>Registered in</dt><dd className="text-on-dark">England &amp; Wales</dd></div>
              <div className="flex justify-between gap-4 border-b border-on-dark/10 pb-2"><dt>Company number</dt><dd className="text-gold">To add</dd></div>
              <div className="flex justify-between gap-4 border-b border-on-dark/10 pb-2"><dt>Registered office</dt><dd className="text-gold">To add</dd></div>
              <div className="flex justify-between gap-4"><dt>Policies</dt><dd className="text-on-dark">Privacy · Terms · Cookies</dd></div>
            </dl>
          </Reveal>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-on-dark/10 pt-6 font-sans text-xs text-on-dark/50 sm:flex-row">
          {/* Fixed year: `new Date()` breaks prerendering when next.config has cacheComponents. Set it to the report year. */}
          <p>&copy; 2026 Orchid AI Ltd. All rights reserved.</p>
          <p>Built by Hizmedia</p>
        </div>
        <RevealObserver />
      </Spotlight>
    </section>
  );
}
