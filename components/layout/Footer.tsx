import { BookOpen, ChevronRight, Facebook, GraduationCap, Instagram, Laptop, ShieldCheck, Youtube, Zap, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { SVGProps } from "react";
import { CookieSettingsButton } from "@/components/cookies/CookieConsent";
import { guideNav, legalNav, siteConfig } from "@/lib/site-config";
import { Logo } from "./Logo";

const HIGHLIGHTS: { icon: LucideIcon; label: string }[] = [
  { icon: Zap, label: "Step-by-step solutions" },
  { icon: ShieldCheck, label: "Verified calculations" },
  { icon: Laptop, label: "Browser-based privacy" },
];

const LEARN = [
  ...guideNav.map((g) => ({ href: g.href, label: g.label })),
  { href: "/how-it-works", label: "How the Solver Works" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];

const POLICY_PATHS = new Set(["/privacy-policy", "/terms-and-conditions", "/cookie-policy", "/disclaimer"]);
const LEGAL = legalNav.filter((l) => POLICY_PATHS.has(l.href));

/* Line icons in the lucide style for the brands lucide does not include. */
type IconProps = SVGProps<SVGSVGElement>;
const svg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const XIcon = (p: IconProps) => (
  <svg {...svg} {...p}>
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
);
const PinterestIcon = (p: IconProps) => (
  <svg {...svg} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M11 21l2-11M10.5 14c.5.7 1.4 1 2.3 1 2 0 3.2-1.6 3.2-3.6C16 9 14.2 7.5 12 7.5S8 9 8 11c0 .8.2 1.4.6 1.9" />
  </svg>
);
const TikTokIcon = (p: IconProps) => (
  <svg {...svg} {...p}>
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
    <path d="M14 3c.4 2.6 2.4 4.5 5 4.6" />
  </svg>
);

/**
 * Social profiles. An icon becomes a link once its profile URL is filled in; until then it is shown
 * as a plain, non-clickable icon so the footer never links to a page that does not exist.
 */
const SOCIAL: { label: string; icon: (p: IconProps) => React.ReactNode; href: string | null }[] = [
  { label: "Facebook", icon: Facebook, href: null },
  { label: "Instagram", icon: Instagram, href: null },
  { label: "Pinterest", icon: PinterestIcon, href: null },
  { label: "X", icon: XIcon, href: null },
  { label: "YouTube", icon: Youtube, href: null },
  { label: "TikTok", icon: TikTokIcon, href: null },
];

const linkClass = "inline-flex min-h-9 items-center text-left text-[16px] leading-snug text-ink transition-colors hover:text-accent-strong";
const socialClass = "grid h-11 w-11 place-items-center rounded-full bg-accent-soft text-ink";

/** Column heading on a light purple band, as in the reference design. */
function ColumnHeading({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 rounded-xl bg-accent-soft/70 px-4 py-3 font-display text-lg font-bold text-ink">
      <Icon aria-hidden className="h-5 w-5 shrink-0 text-accent-strong" />
      {children}
    </h2>
  );
}

/** A link with a small accent chevron in front. */
function ChevronItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2.5 pl-3">
      <ChevronRight aria-hidden className="h-4 w-4 shrink-0 text-accent-strong" />
      {children}
    </li>
  );
}

export function Footer() {
  return (
    <footer className="on-light cv-auto mt-24 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[2.3fr_1fr_1fr] lg:gap-0 lg:py-14">
        {/* Brand, description, social icons and highlights */}
        <div className="min-w-0 md:col-span-2 lg:col-span-1 lg:pr-8">
          <Logo />
          <p className="mt-5 max-w-xl font-mono text-[14px] leading-relaxed text-ink-soft">
            A free online Calculus Solver that helps students and self-learners solve calculus problems instantly. Get clear,
            step-by-step solutions for derivatives, integrals, limits, and more, directly in your browser. Your calculations stay
            private and are never uploaded.
          </p>

          <p className="mt-6 font-display text-base font-bold text-ink">Follow Us</p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {SOCIAL.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`${socialClass} transition-colors hover:bg-accent hover:text-[#ffffff]`}>
                    <Icon aria-hidden className="h-5 w-5" />
                  </a>
                ) : (
                  <span title={label} className={socialClass}>
                    <Icon aria-hidden className="h-5 w-5" />
                    <span className="sr-only">{label}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
            {HIGHLIGHTS.map(({ icon: Icon, label }, i) => (
              <li key={label} className={`flex items-center gap-2 whitespace-nowrap text-[14px] font-medium text-ink ${i > 0 ? "xl:border-l xl:border-line xl:pl-3" : ""}`}>
                <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-strong">
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Learn and guides" className="min-w-0 lg:border-l lg:border-line lg:px-8">
          <ColumnHeading icon={BookOpen}>Learn &amp; Guides</ColumnHeading>
          <ul className="mt-4 space-y-1">
            {LEARN.map((l) => (
              <ChevronItem key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </ChevronItem>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal and policies" className="min-w-0 lg:border-l lg:border-line lg:pl-8">
          <ColumnHeading icon={ShieldCheck}>Legal &amp; Policies</ColumnHeading>
          <ul className="mt-4 space-y-1">
            {LEGAL.map((l) => (
              <ChevronItem key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </ChevronItem>
            ))}
            <ChevronItem>
              <CookieSettingsButton className={`${linkClass} cursor-pointer`} />
            </ChevronItem>
          </ul>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 border-t border-accent/25 py-6 text-sm md:flex-row md:items-center md:justify-center md:gap-6">
          <p className="flex shrink-0 items-center gap-2.5 font-bold text-ink md:border-r md:border-line md:pr-6">
            <GraduationCap aria-hidden className="h-5 w-5 shrink-0 text-accent-strong" />© {new Date().getFullYear()} CalculusSolver.pro
          </p>
          <p className="text-ink-soft">
            {siteConfig.name} is an educational tool. Always check important results and follow your school&apos;s rules on using calculators.
          </p>
        </div>
      </div>
    </footer>
  );
}
