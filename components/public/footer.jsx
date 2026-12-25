import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { Container } from "@/components/public/section";
import { GitHubIcon } from "@/components/public/social-icons";
import { getCategories } from "@/lib/public-api";
import { publicLinks, site } from "@/lib/site";

const socialLinks = [
  { label: "GitHub", href: site.social.github, icon: GitHubIcon },
];

const linkClass = "rounded-sm text-white/80 underline-offset-4 outline-none transition-calm hover:text-white hover:underline focus-visible:ring-3 focus-visible:ring-accent active:text-accent";

export function Footer() {
  return (
    // Extra space on phones: the chat bar stands there
    <footer className="bg-foreground pb-14 text-white sm:pb-0">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <Logo className="text-white" />
          <p className="mt-4 max-w-xs text-white/80">{site.description}</p>
          <ul className="mt-6 flex gap-2">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`BinGo on ${label}`}
                  className="grid size-11 place-items-center rounded-full bg-white/10 outline-none transition-calm hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-accent motion-safe:active:scale-95"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title="Explore">
          {publicLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={linkClass}>{label}</Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="What we collect">
          <Suspense fallback={<li className="text-white/60">Loading...</li>}>
            <CategoryLinks />
          </Suspense>
        </FooterColumn>

        <FooterColumn title="Contact">
          <li>
            <a href={`mailto:${site.email}`} className={`flex gap-2 ${linkClass}`}>
              <Mail className="mt-0.5 size-5 shrink-0" /> {site.email}
            </a>
          </li>
          <li>
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className={`flex gap-2 ${linkClass}`}>
              <Phone className="mt-0.5 size-5 shrink-0" /> {site.phone}
            </a>
          </li>
          <li className="flex gap-2 text-white/80">
            <MapPin className="mt-0.5 size-5 shrink-0" /> {site.address}
          </li>
        </FooterColumn>
      </Container>

      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-3 pt-6 text-sm sm:flex-row sm:justify-between">
          <p className="text-white/80">© {new Date().getFullYear()} BinGo. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
            <Link href="/terms" className={linkClass}>Terms and Conditions</Link>
          </div>
        </Container>
        {/* The name again, as wide as the page. Each letter hops under the mouse. */}
        <p
          aria-hidden="true"
          className="mt-8 flex justify-center overflow-hidden font-heading text-[min(34vw,38rem)] leading-[0.72] font-extrabold tracking-[-0.05em] text-accent select-none"
        >
          {[..."BinGo"].map((letter) => (
            <span key={letter} className="pt-[0.08em] pb-[0.04em] transition-transform duration-300 motion-safe:hover:-translate-y-[0.05em]">
              {letter}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="text-lg font-bold">{title}</h2>
      <ul className="mt-4 space-y-3">{children}</ul>
    </div>
  );
}

async function CategoryLinks() {
  const categories = await getCategories();

  // The API failed or there are no categories: one general link still works
  if (!categories?.length) {
    return (
      <li>
        <Link href="/waste-categories" className={linkClass}>All categories</Link>
      </li>
    );
  }
  return categories.slice(0, 6).map((category) => (
    <li key={category._id}>
      <Link href={`/waste-categories?category=${category._id}`} className={linkClass}>
        {category.name}
      </Link>
    </li>
  ));
}
