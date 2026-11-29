"use client";

/** Safe localStorage helpers: storage can be unavailable (private mode, sandboxed iframes). */
export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("dip-storage", { detail: key }));
  } catch {
    /* ignore */
  }
}

export const PROGRESS_KEY = "dip:completed";
export const BOOKMARK_KEY = "dip:bookmarks";
export const KNOWN_KEY = "dip:known-questions";
