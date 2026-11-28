import { MapPin } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

type Technician = {
  name?: string;
  image?: string | null;
  area?: string | null;
  bio?: string | null;
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return parts.length > 1
    ? `${parts[0][0]}${parts.at(-1)?.[0] ?? ""}`.toUpperCase()
    : (parts[0] || "FM").slice(0, 2).toUpperCase();
}

export function TechnicianCard({ technician }: { technician: Technician | null | undefined }) {
  const name = technician?.name?.trim() || "Technician details unavailable";

  return (
    <section className="rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-6" aria-labelledby="technician-card-heading">
      <SectionHeading id="technician-card-heading" label="YOUR TECHNICIAN">Meet the technician</SectionHeading>
      <div className="mt-6 flex min-w-0 items-center gap-4">
        <span className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-secondary font-heading text-xl font-semibold text-secondary-foreground">
          {technician?.image ? (
            <Image src={technician.image} alt={name} width={64} height={64} unoptimized className="size-full object-cover" />
          ) : initials(name)}
        </span>
        <div className="min-w-0">
          <p className="break-words font-heading text-lg font-semibold">{name}</p>
          {technician?.area && (
            <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="break-words">{technician.area}</span>
            </p>
          )}
        </div>
      </div>
      {technician?.bio && <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{technician.bio}</p>}
    </section>
  );
}
