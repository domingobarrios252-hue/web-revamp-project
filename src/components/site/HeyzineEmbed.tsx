import { useRef } from "react";
import { Maximize2 } from "lucide-react";
import { parseHeyzineEmbed } from "@/lib/heyzineEmbed";

/** Revista Heyzine reutilizable: carga diferida, responsive y pantalla completa. */
export function HeyzineEmbed({ url, title, caption }: { url: string; title?: string; caption?: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const src = parseHeyzineEmbed(url);
  if (!src) return null;
  const label = title?.trim() || "Revista digital";
  const fullscreen = () => {
    const el = ref.current;
    if (el?.requestFullscreen) void el.requestFullscreen().catch(() => window.open(src, "_blank", "noopener"));
    else window.open(src, "_blank", "noopener");
  };
  return (
    <figure className="my-2">
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-muted sm:aspect-[4/3] lg:aspect-[16/10]">
        <iframe
          ref={ref}
          src={src}
          title={label}
          loading="lazy"
          allow="fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <figcaption className="min-w-0 text-sm text-muted-foreground">{caption}</figcaption>
        <button type="button" onClick={fullscreen} className="font-condensed inline-flex min-h-11 shrink-0 items-center gap-2 border border-gold px-4 text-[11px] font-bold uppercase tracking-widest text-gold hover:bg-gold hover:text-background">
          <Maximize2 className="h-4 w-4" /> Pantalla completa
        </button>
      </div>
    </figure>
  );
}
