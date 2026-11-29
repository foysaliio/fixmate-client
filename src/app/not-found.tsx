import { Search, Wrench } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100svh-4.5rem)] items-center bg-background py-16 text-foreground">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <div aria-hidden="true" className="relative mb-8 flex size-20 items-center justify-center rounded-2xl border border-border bg-card text-primary">
            <Wrench className="size-9" strokeWidth={1.6} />
            <span className="absolute -right-2 -bottom-2 flex size-9 items-center justify-center rounded-full border border-border bg-secondary text-secondary-foreground">
              <Search className="size-4" strokeWidth={2} />
            </span>
          </div>
          <SectionHeading label="404 / MISSING PAGE" level="h1">Page not found</SectionHeading>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            This page or repair service is no longer available. Let’s get you back to the start.
          </p>
          <Button render={<Link href="/" />} nativeButton={false} className="mt-8">Back to Home</Button>
        </div>
      </div>
    </main>
  );
}
