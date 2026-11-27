import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  GripVertical,
  Plus,
  Trash2,
  Type,
  Heading as HeadingIcon,
  Image as ImageIcon,
  Images,
  Film,
  Quote,
  Minus,
  List as ListIcon,
  Copy,
  Upload,
  Columns2,
  Link2,
  BookOpen,
} from "lucide-react";
import { parseHeyzineEmbed } from "@/lib/heyzineEmbed";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { GalleryUploadField } from "@/components/admin/GalleryUploadField";
import { NewsVideoUploadField } from "@/components/admin/NewsVideoUploadField";
import { NewsContentBlocks } from "@/components/site/NewsContentBlocks";
import {
  BLOCK_LABELS,
  createBlock,
  duplicateBlock,
  newBlockId,
  validateBlocks,
  type NewsBlock,
  type NewsBlockType,
} from "@/lib/newsBlocks";
import { AlertTriangle, AlertCircle } from "lucide-react";


const TYPE_ICONS: Record<NewsBlockType, React.ComponentType<{ className?: string }>> = {
  text: Type,
  heading: HeadingIcon,
  image: ImageIcon,
  gallery: Images,
  video: Film,
  quote: Quote,
  list: ListIcon,
  divider: Minus,
  imageText: Columns2,
  button: Link2,
  heyzine: BookOpen,
};

const TYPE_ORDER: NewsBlockType[] = [
  "text",
  "heading",
  "image",
  "gallery",
  "video",
  "quote",
  "list",
  "divider",
  "heyzine",
];

async function uploadImage(file: File, nameHint?: string): Promise<string | null> {
  const ext = file.name.split(".").pop() ?? "jpg";
  const prefix =
    (nameHint ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) ||
    crypto.randomUUID();
  const path = `news/blocks/${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) {
    toast.error(error.message);
    return null;
  }
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

type Props = {
  value: NewsBlock[];
  onChange: (blocks: NewsBlock[]) => void;
  /** Slug o título para nombrar los archivos subidos. */
  nameHint?: string;
  /** Título de la noticia para la previsualización. */
  title?: string;
  /** Tipos de bloque disponibles (por defecto, los de noticias). */
  allowedTypes?: NewsBlockType[];
};

export function ContentBlocksEditor({ value, onChange, nameHint, title, allowedTypes = TYPE_ORDER }: Props) {
  const [preview, setPreview] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [fileOver, setFileOver] = useState(false);
  const [uploading, setUploading] = useState(0);

  /** Sube imágenes soltadas/seleccionadas y las inserta como bloques en `index`. */
  const insertFiles = async (files: File[], index: number) => {
    const imgs = files.filter((f) => f.type.startsWith("image/"));
    if (imgs.length === 0) return;
    setUploading((n) => n + imgs.length);
    const urls: string[] = [];
    for (const f of imgs) {
      const u = await uploadImage(f, nameHint);
      if (u) urls.push(u);
      setUploading((n) => n - 1);
    }
    if (urls.length === 0) return;
    const created: NewsBlock[] =
      urls.length === 1
        ? [{ id: newBlockId(), type: "image", url: urls[0], caption: "", alt: "", width: "normal" }]
        : [{ id: newBlockId(), type: "gallery", images: urls, caption: "" }];
    const next = [...value];
    next.splice(Math.min(index, next.length), 0, ...created);
    onChange(next);
    toast.success(urls.length === 1 ? "Imagen añadida al artículo" : `Galería de ${urls.length} imágenes añadida`);
  };

  const issues = validateBlocks(value);
  const errors = issues.filter((i) => i.level === "error");
  const warnings = issues.filter((i) => i.level === "warning");

  const update = (index: number, patch: Partial<NewsBlock>) => {
    onChange(value.map((b, i) => (i === index ? ({ ...b, ...patch } as NewsBlock) : b)));
  };

  const remove = (index: number) => onChange(value.filter((_, i) => i !== index));
  const move = (from: number, to: number) => {
    if (to < 0 || to >= value.length || from === to) return;
    const next = [...value];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };
  const insertAt = (index: number, type: NewsBlockType) => {
    const next = [...value];
    next.splice(index, 0, createBlock(type));
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-condensed text-[11px] uppercase tracking-widest text-muted-foreground">
          Bloques de contenido ({value.length})
        </span>
        <button
          type="button"
          onClick={() => setPreview((p) => !p)}
          className="font-condensed inline-flex min-h-11 items-center gap-2 border border-border px-3 py-2 text-xs uppercase tracking-widest text-gold hover:bg-gold/10"
        >
          {preview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {preview ? "Volver a editar" : "Previsualizar"}
        </button>
      </div>

      {issues.length > 0 && (
        <div
          className={`border p-3 text-xs ${
            errors.length > 0 ? "border-destructive/60 bg-destructive/5" : "border-gold/50 bg-gold/5"
          }`}
        >
          <p className="font-condensed mb-2 inline-flex items-center gap-2 uppercase tracking-widest">
            {errors.length > 0 ? (
              <>
                <AlertCircle className="h-4 w-4 text-destructive" />
                <span className="text-destructive">
                  {errors.length} campo(s) obligatorio(s) sin completar
                </span>
              </>
            ) : (
              <>
                <AlertTriangle className="h-4 w-4 text-gold" />
                <span className="text-gold">{warnings.length} recomendación(es)</span>
              </>
            )}
          </p>
          <ul className="space-y-1">
            {issues.map((it, k) => (
              <li
                key={k}
                className={it.level === "error" ? "text-destructive" : "text-muted-foreground"}
              >
                Bloque {it.index + 1} · {BLOCK_LABELS[it.type]}: {it.message}
              </li>
            ))}
          </ul>
          {errors.length > 0 && (
            <p className="mt-2 text-muted-foreground">
              Completa estos campos antes de publicar la noticia.
            </p>
          )}
        </div>
      )}



      {preview ? (
        <div className="border border-border bg-background p-4">
          {value.length === 0 ? (
            <p className="text-sm italic text-muted-foreground">Sin bloques que previsualizar.</p>
          ) : (
            <NewsContentBlocks blocks={value} title={title || "Vista previa"} />
          )}
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            if (dragIndex === null && e.dataTransfer.types.includes("Files")) {
              e.preventDefault();
              setFileOver(true);
            }
          }}
          onDragLeave={(e) => {
            if (e.currentTarget === e.target) setFileOver(false);
          }}
          onDrop={(e) => {
            if (dragIndex !== null || e.dataTransfer.files.length === 0) return;
            e.preventDefault();
            setFileOver(false);
            void insertFiles(Array.from(e.dataTransfer.files), value.length);
          }}
          className={fileOver ? "outline outline-2 outline-dashed outline-gold/70" : ""}
        >
          <AddBar types={allowedTypes} onAdd={(t) => insertAt(0, t)} label="Insertar al principio" />

          {value.map((block, index) => {
            const Icon = TYPE_ICONS[block.type];
            return (
              <div key={block.id}>
                <div
                  draggable
                  onDragStart={() => setDragIndex(index)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (dragIndex !== null) setOverIndex(index);
                  }}
                  onDragEnd={() => {
                    setDragIndex(null);
                    setOverIndex(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragIndex === null && e.dataTransfer.files.length > 0) {
                      e.stopPropagation();
                      setFileOver(false);
                      void insertFiles(Array.from(e.dataTransfer.files), index + 1);
                      return;
                    }
                    if (dragIndex !== null) move(dragIndex, index);
                    setDragIndex(null);
                    setOverIndex(null);
                  }}
                  className={`border bg-surface p-3 ${
                    overIndex === index && dragIndex !== null && dragIndex !== index
                      ? "border-gold"
                      : "border-border"
                  } ${dragIndex === index ? "opacity-60" : ""}`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-condensed inline-flex cursor-grab items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gold">
                      <GripVertical className="h-4 w-4 text-muted-foreground" />
                      <Icon className="h-3.5 w-3.5" />
                      {index + 1}. {BLOCK_LABELS[block.type]}
                    </span>
                    <div className="flex items-center gap-1">
                      <SmallBtn title="Subir" onClick={() => move(index, index - 1)}>
                        <ArrowUp className="h-4 w-4" />
                      </SmallBtn>
                      <SmallBtn title="Bajar" onClick={() => move(index, index + 1)}>
                        <ArrowDown className="h-4 w-4" />
                      </SmallBtn>
                      <SmallBtn
                        title="Duplicar"
                        onClick={() => {
                          const next = [...value];
                          next.splice(index + 1, 0, duplicateBlock(block));
                          onChange(next);
                        }}
                      >
                        <Copy className="h-4 w-4" />
                      </SmallBtn>
                      <SmallBtn title="Eliminar" danger onClick={() => remove(index)}>
                        <Trash2 className="h-4 w-4" />
                      </SmallBtn>
                    </div>
                  </div>

                  <BlockFields
                    block={block}
                    nameHint={nameHint}
                    onPatch={(patch) => update(index, patch)}
                  />
                </div>
                <AddBar types={allowedTypes} onAdd={(t) => insertAt(index + 1, t)} label="Insertar aquí" />
              </div>
            );
          })}

          {value.length === 0 && (
            <p className="text-xs text-muted-foreground">
              Añade bloques para construir el reportaje: texto → imagen → texto → vídeo… Se
              publicarán en este mismo orden. 
            </p>
          )}

          <label className="font-condensed mt-2 flex min-h-16 cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-gold/40 bg-gold/5 p-3 text-center text-[11px] uppercase tracking-widest text-gold hover:bg-gold/10">
            <Upload className="h-4 w-4" />
            {uploading > 0
              ? `Subiendo ${uploading} imagen(es)…`
              : "Arrastra imágenes aquí o pulsa para subirlas al final del artículo"}
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                e.target.value = "";
                void insertFiles(files, value.length);
              }}
            />
          </label>
        </div>
      )}
    </div>
  );
}

function AddBar({ onAdd, label, types }: { onAdd: (t: NewsBlockType) => void; label: string; types: NewsBlockType[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="py-1">
      {open ? (
        <div className="flex flex-wrap items-center gap-2 border border-dashed border-gold/50 p-2">
          {types.map((t) => {
            const Icon = TYPE_ICONS[t];
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  onAdd(t);
                  setOpen(false);
                }}
                className="font-condensed inline-flex min-h-11 items-center gap-1.5 border border-border bg-background px-3 py-2 text-[11px] uppercase tracking-widest hover:border-gold hover:text-gold"
              >
                <Icon className="h-3.5 w-3.5" /> {BLOCK_LABELS[t]}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="font-condensed px-2 py-2 text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
          >
            Cancelar
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="font-condensed inline-flex min-h-11 w-full items-center justify-center gap-1.5 border border-dashed border-border py-2 text-[11px] uppercase tracking-widest text-muted-foreground hover:border-gold hover:text-gold"
        >
          <Plus className="h-3.5 w-3.5" /> {label}
        </button>
      )}
    </div>
  );
}

function SmallBtn({
  children,
  title,
  onClick,
  danger,
}: {
  children: React.ReactNode;
  title: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      className={`inline-flex h-11 w-11 items-center justify-center border border-border hover:border-gold ${
        danger ? "text-destructive hover:border-destructive" : "text-muted-foreground hover:text-gold"
      }`}
    >
      {children}
    </button>
  );
}

function BlockFields({
  block,
  nameHint,
  onPatch,
}: {
  block: NewsBlock;
  nameHint?: string;
  onPatch: (patch: Partial<NewsBlock>) => void;
}) {
  const inputCls =
    "w-full border border-border bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";

  switch (block.type) {
    case "text":
      return (
        <textarea
          value={block.text}
          onChange={(e) => onPatch({ text: e.target.value })}
          rows={6}
          placeholder="Texto del párrafo. Admite **negrita**, *cursiva*, listas y [enlaces](https://…)."
          className={inputCls}
        />
      );

    case "heading":
      return (
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={block.text}
            onChange={(e) => onPatch({ text: e.target.value })}
            placeholder="Título de la sección"
            className={inputCls}
          />
          <select
            value={block.level}
            onChange={(e) => onPatch({ level: Number(e.target.value) === 3 ? 3 : 2 })}
            className="border border-border bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
          >
            <option value={2}>Título (H2)</option>
            <option value={3}>Subtítulo (H3)</option>
          </select>
        </div>
      );

    case "image":
      return (
        <div className="space-y-2">
          <ImageUploadField
            value={block.url}
            onChange={(url) => onPatch({ url })}
            folder="news/blocks"
            nameHint={nameHint}
            placeholder="URL o subir imagen"
          />
          <input
            value={block.caption ?? ""}
            onChange={(e) => onPatch({ caption: e.target.value })}
            placeholder="Pie de foto (opcional)"
            className={inputCls}
          />
          <input
            value={block.alt ?? ""}
            onChange={(e) => onPatch({ alt: e.target.value })}
            placeholder="Texto alternativo (SEO y accesibilidad)"
            className={inputCls}
          />
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                checked={(block.width ?? "normal") === "normal"}
                onChange={() => onPatch({ width: "normal" })}
                className="accent-[var(--gold,#caa15a)]"
              />
              Ancho normal
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                checked={block.width === "full"}
                onChange={() => onPatch({ width: "full" })}
                className="accent-[var(--gold,#caa15a)]"
              />
              Ancho completo
            </label>
          </div>
        </div>
      );

    case "gallery":
      return (
        <div className="space-y-2">
          <GalleryUploadField
            value={block.images}
            onChange={(images) => onPatch({ images })}
            folder="news/blocks"
            nameHint={nameHint}
          />
          <input
            value={block.caption ?? ""}
            onChange={(e) => onPatch({ caption: e.target.value })}
            placeholder="Pie de galería (opcional)"
            className={inputCls}
          />
        </div>
      );

    case "video":
      return (
        <div className="space-y-2">
          <NewsVideoUploadField
            value={block.fileUrl ?? ""}
            onChange={(fileUrl) => onPatch({ fileUrl })}
            nameHint={nameHint}
          />
          <input
            value={block.embedUrl ?? ""}
            onChange={(e) => onPatch({ embedUrl: e.target.value })}
            placeholder="URL o embed externo (YouTube, Vimeo, Facebook, Twitch…)"
            className={inputCls}
          />
          <ImageUploadField
            value={block.posterUrl ?? ""}
            onChange={(posterUrl) => onPatch({ posterUrl })}
            folder="news/blocks"
            nameHint={nameHint}
            placeholder="Miniatura del vídeo (opcional)"
          />
          <input
            value={block.caption ?? ""}
            onChange={(e) => onPatch({ caption: e.target.value })}
            placeholder="Pie del vídeo (opcional)"
            className={inputCls}
          />
        </div>
      );

    case "quote":
      return (
        <div className="space-y-2">
          <textarea
            value={block.text}
            onChange={(e) => onPatch({ text: e.target.value })}
            rows={3}
            placeholder="Texto de la cita"
            className={inputCls}
          />
          <input
            value={block.author ?? ""}
            onChange={(e) => onPatch({ author: e.target.value })}
            placeholder="Autor de la cita (opcional)"
            className={inputCls}
          />
        </div>
      );

    case "list":
      return (
        <div className="space-y-2">
          <textarea
            value={block.items.join("\n")}
            onChange={(e) => onPatch({ items: e.target.value.split("\n") })}
            rows={4}
            placeholder={"Un elemento por línea\nSegundo elemento\nTercer elemento"}
            className={inputCls}
          />
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={block.ordered === true}
              onChange={(e) => onPatch({ ordered: e.target.checked })}
              className="accent-[var(--gold,#caa15a)]"
            />
            Lista numerada
          </label>
        </div>
      );

    case "divider":
      return <hr className="border-border" />;

    case "imageText":
      return (
        <div className="space-y-2">
          <ImageUploadField
            value={block.url}
            onChange={(url) => onPatch({ url })}
            folder="specials/blocks"
            nameHint={nameHint}
            placeholder="URL o subir imagen"
          />
          <input
            value={block.alt ?? ""}
            onChange={(e) => onPatch({ alt: e.target.value })}
            placeholder="Texto alternativo de la imagen"
            className={inputCls}
          />
          <textarea
            value={block.text}
            onChange={(e) => onPatch({ text: e.target.value })}
            rows={5}
            placeholder="Texto junto a la imagen. Admite **negrita** y [enlaces](https://…)."
            className={inputCls}
          />
          <select
            value={block.position ?? "left"}
            onChange={(e) => onPatch({ position: e.target.value === "right" ? "right" : "left" })}
            className="border border-border bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
          >
            <option value="left">Imagen a la izquierda</option>
            <option value="right">Imagen a la derecha</option>
          </select>
        </div>
      );

    case "button":
      return (
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={block.label}
            onChange={(e) => onPatch({ label: e.target.value })}
            placeholder="Texto del botón"
            className={inputCls}
          />
          <input
            value={block.url}
            onChange={(e) => onPatch({ url: e.target.value })}
            placeholder="https://… o /ruta-interna"
            className={inputCls}
          />
        </div>
      );

    case "heyzine": {
      const valid = parseHeyzineEmbed(block.url);
      return (
        <div className="space-y-2">
          <textarea
            value={block.url}
            onChange={(e) => onPatch({ url: e.target.value })}
            onBlur={(e) => { const v = parseHeyzineEmbed(e.target.value); if (v) onPatch({ url: v }); }}
            rows={3}
            placeholder='Pega el código <iframe src="https://heyzine.com/flip-book/…"> o el enlace de Heyzine'
            className={inputCls + " font-mono text-xs"}
          />
          {block.url.trim() && (
            <p className={"text-xs " + (valid ? "text-gold" : "text-destructive")}>
              {valid ? "Código válido de Heyzine." : "Solo se admiten enlaces https de heyzine.com."}
            </p>
          )}
          <input value={block.title ?? ""} onChange={(e) => onPatch({ title: e.target.value })} placeholder="Título de la revista" className={inputCls} />
          <input value={block.caption ?? ""} onChange={(e) => onPatch({ caption: e.target.value })} placeholder="Pie opcional" className={inputCls} />
          <p className="text-[11px] text-muted-foreground">Elige su posición con «Insertar aquí» o las flechas de subir/bajar.</p>
        </div>
      );
    }
  }
}
