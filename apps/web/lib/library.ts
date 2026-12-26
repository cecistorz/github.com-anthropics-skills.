/** Personal library: saved article slugs, kept in localStorage on this device only. */
const KEY = "hlj-library";
const EVENT = "hlj-library-change";

export function readLibrary(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string" && /^[a-z0-9-]{1,120}$/.test(x)) : [];
  } catch {
    return [];
  }
}

export function writeLibrary(slugs: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...new Set(slugs)].slice(0, 500)));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* storage unavailable (private mode / quota): saving silently degrades */
  }
}

/** Throws when storage is blocked, so the caller can say so instead of claiming the data is gone. */
export function clearLibrary() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeLibrary(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
