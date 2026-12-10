import { profile } from "./profile";
import type { Locale, Resolve, ResolvedProfile } from "./types";

function isLocalized(value: object): value is Record<Locale, string> {
  const keys = Object.keys(value);
  return keys.length === 2 && "bn" in value && "en" in value;
}

function resolve<T>(value: T, locale: Locale): Resolve<T> {
  if (Array.isArray(value)) return value.map((item) => resolve(item, locale)) as Resolve<T>;
  if (value && typeof value === "object") {
    if (isLocalized(value)) return value[locale] as Resolve<T>;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item, locale)])) as Resolve<T>;
  }
  return value as Resolve<T>;
}

const cache = new Map<Locale, ResolvedProfile>();

/** The profile in one language. */
export function getProfile(locale: Locale): ResolvedProfile {
  let resolved = cache.get(locale);
  if (!resolved) {
    resolved = resolve(profile, locale);
    cache.set(locale, resolved);
  }
  return resolved;
}
