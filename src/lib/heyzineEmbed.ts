// Validación de revistas Heyzine: solo se guarda la URL https de un dominio Heyzine autorizado.
export const HEYZINE_HOSTS = ["heyzine.com", "www.heyzine.com"];

export function isAllowedHeyzineHost(host: string): boolean {
  const h = host.toLowerCase();
  return HEYZINE_HOSTS.includes(h) || /^[a-z0-9-]+\.heyzine\.com$/.test(h);
}

/** Acepta el código iframe o una URL directa; devuelve la URL segura o null. */
export function parseHeyzineEmbed(input: string): string | null {
  const raw = (input ?? "").trim();
  if (!raw) return null;
  let candidate = raw;
  if (/<\s*iframe/i.test(raw)) {
    const m = raw.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
    if (!m) return null;
    candidate = m[1].replace(/&amp;/g, "&");
  }
  try {
    const u = new URL(candidate);
    if (u.protocol !== "https:" || u.username || u.password || u.port) return null;
    if (!isAllowedHeyzineHost(u.hostname)) return null;
    return u.toString();
  } catch {
    return null;
  }
}
