import type { ReactNode } from "react";

const pulse = "animate-pulse rounded-md bg-muted motion-reduce:animate-none";
const slots = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth"];

function LoadingFrame({ children, label, dashboard = false }: { children: ReactNode; label: string; dashboard?: boolean }) {
  return (
    <main role="status" aria-label={label} className={`bg-background text-foreground ${dashboard ? "py-12 sm:py-16 lg:py-20" : "py-16 sm:py-20 lg:py-24"}`}>
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </main>
  );
}

function HeadingSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div className="max-w-3xl">
      <div className={`${pulse} h-4 w-40`} />
      <div className={`${pulse} mt-4 h-10 w-3/4 max-w-md ${compact ? "sm:h-11" : "sm:h-16"}`} />
      <div className={`${pulse} mt-6 h-4 w-full max-w-xl`} />
    </div>
  );
}

export function ServiceCardSkeleton() {
  return (
    <li className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
      <div className={`${pulse} aspect-[16/10] rounded-none`} />
      <div className="p-5">
        <div className={`${pulse} h-3 w-2/3`} />
        <div className={`${pulse} mt-4 h-6 w-4/5`} />
        <div className={`${pulse} mt-3 h-4 w-full`} />
        <div className={`${pulse} mt-2 h-4 w-2/3`} />
        <div className="mt-5 space-y-3 border-t border-border pt-4">
          <div className={`${pulse} h-4 w-3/5`} />
          <div className={`${pulse} h-4 w-1/2`} />
        </div>
        <div className="mt-6 flex items-end justify-between gap-3">
          <div className={`${pulse} h-8 w-20`} />
          <div className={`${pulse} h-11 w-24 rounded-full`} />
        </div>
      </div>
    </li>
  );
}

export function HomeLoading() {
  return (
    <LoadingFrame label="Loading home page">
      <div className="grid min-h-[28rem] items-center gap-8 lg:grid-cols-2">
        <div><HeadingSkeleton /><div className={`${pulse} mt-8 h-11 w-40 rounded-full`} /></div>
        <div className={`${pulse} aspect-[4/3] rounded-xl`} />
      </div>
      <div className={`${pulse} mt-10 h-9 w-64`} />
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {slots.slice(0, 6).map((slot) => <ServiceCardSkeleton key={slot} />)}
      </ul>
    </LoadingFrame>
  );
}

export function ServicesLoading() {
  return (
    <LoadingFrame label="Loading services">
      <HeadingSkeleton />
      <div className="mt-10 rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {slots.slice(0, 4).map((slot) => <div key={slot} className={`${pulse} h-18`} />)}
        </div>
        <div className={`${pulse} mt-5 h-11 w-36 rounded-full`} />
      </div>
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {slots.slice(0, 6).map((slot) => <ServiceCardSkeleton key={slot} />)}
      </ul>
    </LoadingFrame>
  );
}

export function ServiceDetailsLoading() {
  return (
    <LoadingFrame label="Loading service details">
      <div className={`${pulse} mb-8 h-5 w-32`} />
      <HeadingSkeleton />
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,1fr)] lg:gap-10">
        <div className="space-y-8">
          <div className={`${pulse} aspect-[16/10] rounded-xl`} />
          <div className={`${pulse} h-36 rounded-xl`} />
          <div className={`${pulse} h-28 rounded-xl`} />
        </div>
        <div className="h-fit rounded-xl border border-border bg-card p-5 sm:p-6">
          <div className={`${pulse} h-4 w-28`} />
          <div className={`${pulse} mt-3 h-9 w-40`} />
          <div className="mt-6 space-y-5 border-t border-border pt-5">
            {slots.slice(0, 3).map((slot) => <div key={slot} className={`${pulse} h-11 w-3/4`} />)}
          </div>
          <div className={`${pulse} mt-8 h-11 w-full rounded-full`} />
        </div>
      </div>
    </LoadingFrame>
  );
}

export function DashboardOverviewLoading() {
  return (
    <LoadingFrame label="Loading dashboard overview" dashboard>
      <HeadingSkeleton compact />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {slots.slice(0, 3).map((slot) => (
          <div key={slot} className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className={`${pulse} h-4 w-2/3`} />
            <div className={`${pulse} mt-3 h-10 w-16`} />
            <div className={`${pulse} mt-2 h-4 w-4/5`} />
          </div>
        ))}
      </div>
      <div className={`${pulse} mt-10 h-9 w-56`} />
      <div className="mt-5 rounded-xl border border-border bg-card p-5 sm:p-7">
        {slots.slice(0, 4).map((slot) => <div key={slot} className={`${pulse} mb-4 h-5 w-full last:mb-0`} />)}
      </div>
    </LoadingFrame>
  );
}

export function DashboardListLoading({ label = "Loading dashboard data", columns = 5, summaryCard = false }: { label?: string; columns?: number; summaryCard?: boolean }) {
  return (
    <LoadingFrame label={label} dashboard>
      <HeadingSkeleton compact />
      {summaryCard && (
        <div className="mt-8 rounded-xl border border-border bg-card p-6 sm:p-8">
          <div className={`${pulse} h-4 w-32`} />
          <div className={`${pulse} mt-3 h-9 w-44`} />
        </div>
      )}
      <div className={`${summaryCard ? "mt-6" : "mt-8"} space-y-4 lg:hidden`}>
        {slots.slice(0, 3).map((slot) => (
          <div key={slot} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3"><div className={`${pulse} size-14 shrink-0`} /><div className={`${pulse} h-5 w-2/3`} /></div>
            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-5">
              {slots.slice(0, 4).map((item) => <div key={item} className={`${pulse} h-9`} />)}
            </div>
          </div>
        ))}
      </div>
      <div className={`${summaryCard ? "mt-6" : "mt-8"} hidden overflow-hidden rounded-xl border border-border bg-card lg:block`}>
        <div className="grid gap-4 bg-muted/60 px-5 py-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {slots.slice(0, columns).map((slot) => <div key={slot} className="h-4 rounded bg-border/70" />)}
        </div>
        {slots.slice(0, 4).map((row) => (
          <div key={row} className="grid gap-4 border-t border-border px-5 py-5" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
            {slots.slice(0, columns).map((col) => <div key={col} className={`${pulse} h-8`} />)}
          </div>
        ))}
      </div>
    </LoadingFrame>
  );
}
