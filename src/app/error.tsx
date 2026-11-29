"use client";

import { Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-[calc(100svh-4.5rem)] items-center bg-background py-16 text-foreground">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <div aria-hidden="true" className="mb-8 flex size-20 items-center justify-center rounded-2xl border border-border bg-card text-primary">
            <Wrench className="size-9" strokeWidth={1.6} />
          </div>
          <SectionHeading label="TEMPORARY PROBLEM" level="h1">Something went wrong</SectionHeading>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            We couldn’t load this page. Please try again.
          </p>
          <Button type="button" onClick={() => reset()} className="mt-8">Try Again</Button>
        </div>
      </div>
    </main>
  );
}
