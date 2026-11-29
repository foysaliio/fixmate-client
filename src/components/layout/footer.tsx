import Link from "next/link";
import { FixMateLogo } from "@/components/layout/fixmate-logo";
import { footerDetails } from "@/components/layout/footer-details";

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/about" },
];

const categoryLinks = ["Smartphone", "Laptop & PC", "AC", "Refrigerator"];

const linkClass =
  "w-fit rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none";

function SocialIcon({ name }: { name: "facebook" | "instagram" | "x" }) {
  if (name === "facebook") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.7" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
      <path d="M18.901 1.153h3.68L14.54 10.35 24 22.847h-7.406l-5.8-7.584-6.635 7.584H.474l8.6-9.842L0 1.153h7.594l5.243 6.932 6.064-6.932Zm-1.29 19.49h2.039L6.486 3.241H4.298l13.313 17.402Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="border-t border-border bg-muted/40">
      <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-7 sm:px-8 sm:pt-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.2fr] md:gap-8">
          <div>
            <FixMateLogo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A simpler way to find trusted help for everyday repairs.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-4 text-sm font-semibold text-foreground">Explore</h2>
            <ul className="flex flex-col gap-3">
              {pageLinks.map(({ label, href }) => (
                <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Popular categories">
            <h2 className="mb-4 text-sm font-semibold text-foreground">Popular Categories</h2>
            <ul className="flex flex-col gap-3">
              {categoryLinks.map((category) => (
                <li key={category}>
                  <Link href={`/services?category=${encodeURIComponent(category)}`} className={linkClass}>
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-foreground">Contact</h2>
            <dl className="space-y-3 text-sm">
              <div><dt className="font-medium">Email</dt><dd className="mt-0.5 text-muted-foreground">{footerDetails.email}</dd></div>
              <div><dt className="font-medium">Phone</dt><dd className="mt-0.5 text-muted-foreground">{footerDetails.phone}</dd></div>
              <div><dt className="font-medium">Address</dt><dd className="mt-0.5 text-muted-foreground">{footerDetails.address}</dd></div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} FixMate. All rights reserved.</p>
          <nav className="flex items-center gap-3" aria-label="Social links">
            {(["facebook", "instagram", "x"] as const).map((name) => (
              <a
                key={name}
                href={footerDetails.socials[name]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name === "x" ? "X" : name[0].toUpperCase() + name.slice(1)} (opens in a new tab)`}
                className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
              >
                <SocialIcon name={name} />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
