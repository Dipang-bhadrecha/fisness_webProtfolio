import { Download, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/Button";

/** One platform's download: icon, name, who it is for, the button and small print.
 *  Used on the home page (Fisness) and on /fishtoken. */
export function DownloadCard({
  icon: Icon,
  platform,
  title,
  audience,
  version,
  href,
  cta,
  external,
  notes,
}: {
  icon: LucideIcon;
  platform: string;
  title: string;
  audience: string;
  version?: string;
  href: string;
  cta: string;
  external?: boolean;
  /** Small print shown under the button. */
  notes?: string[];
}) {
  return (
    <div className="flex flex-col rounded-2xl bg-white border border-ink/[0.08] p-6 text-left">
      <div className="flex items-center gap-3 mb-4">
        <span className="grid place-items-center w-11 h-11 rounded-xl bg-teal/[0.08] text-teal">
          <Icon size={22} strokeWidth={2} />
        </span>
        <div>
          <p className="font-mono text-[11px] text-muted-faint tracking-wider">
            {platform}
          </p>
          <p className="font-display font-bold text-lg leading-tight">
            {title}
          </p>
        </div>
      </div>
      <p className="text-[15px] text-muted leading-[1.6] mb-5 flex-1">
        {audience}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          href={href}
          icon={Download}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="px-5 py-3 text-[15px]"
        >
          {cta}
        </Button>
        {version ? (
          <span className="font-mono text-xs text-muted-faint">v{version}</span>
        ) : null}
      </div>
      {notes?.length ? (
        <ul className="mt-4 space-y-1.5 text-[13px] text-muted leading-[1.5]">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
