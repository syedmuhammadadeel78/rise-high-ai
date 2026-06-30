import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/data/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" }
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" }
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-white/[0.01] pt-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_.7fr_1.15fr_.8fr] lg:gap-12">
          <div>
            <Logo />
            <p className="mt-5 font-display text-lg font-semibold leading-7 tracking-[-0.03em] text-white/85">
              Automating Businesses.
              <br />
              <span className="text-primary">Accelerating Growth.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/40">
              Helping businesses streamline operations using AI Automation, AI Agents,
              n8n and GoHighLevel.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">
              Quick Links
            </h2>
            <nav className="mt-5 space-y-3" aria-label="Footer navigation">
              {quickLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-white/40 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">
              Contact
            </h2>
            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.13em] text-white/25">Email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-1 block text-white/50 transition-colors hover:text-primary"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.13em] text-white/25">
                  LinkedIn
                </p>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block break-all text-white/50 transition-colors hover:text-primary"
                >
                  linkedin.com/in/syed-muhammad-adeel-a46939169
                </a>
              </div>
              <a
                href={siteConfig.consultation}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
              >
                Book Consultation <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">
              Legal
            </h2>
            <nav className="mt-5 space-y-3" aria-label="Legal">
              {legalLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-white/40 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/[0.07] py-6 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Rise High AI</p>
          <p>All Rights Reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
