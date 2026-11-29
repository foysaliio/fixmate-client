import { Wrench } from "lucide-react";
import Link from "next/link";

export function FixMateLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      aria-label="FixMate home"
      className="inline-flex w-fit items-center gap-2 rounded-sm font-heading text-[1.35rem] font-bold leading-none tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      onClick={onClick}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
        <Wrench aria-hidden="true" className="size-5 text-primary" strokeWidth={2.3} />
      </span>
      <span>
        <span className="text-primary">Fix</span>
        <span className="text-foreground">Mate</span>
      </span>
    </Link>
  );
}
