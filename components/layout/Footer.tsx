import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { navigation, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-10">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-xs text-white/35">
            © {new Date().getFullYear()} Rise High AI. Built for better business.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {navigation.map((item) => (
            <a
              className="text-xs text-white/45 transition-colors hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
          <a className="text-xs text-white/45 hover:text-white" href={`mailto:${siteConfig.email}`}>
            Email
          </a>
        </div>
      </Container>
    </footer>
  );
}
