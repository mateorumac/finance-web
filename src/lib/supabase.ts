import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL as string;
const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string;

/**
 * Supabase browser client for all billing pages.
 *
 * The `apikey` header is explicitly included in `global.headers` so that
 * supabase.functions.invoke() always attaches it to every Edge Function
 * request. Without this, the FunctionsClient inherits an empty `this.headers`
 * object and the Supabase gateway rejects the request with 401 Invalid JWT
 * even when a valid Authorization token is present.
 *
 * auth.storage uses a cookie adapter scoped to .tryeaseful.com so that a
 * session established on app.tryeaseful.com is readable here without any
 * token-passing or handoff flow. Falls back to localStorage on localhost so
 * local development is not affected.
 */

const onProductionDomain =
  window.location.hostname === "tryeaseful.com" ||
  window.location.hostname.endsWith(".tryeaseful.com");

const cookieStorage = {
  getItem(key: string): string | null {
    const prefix = `${key}=`;
    const match = document.cookie.split("; ").find((c) => c.startsWith(prefix));
    if (!match) return null;
    try {
      return decodeURIComponent(match.slice(prefix.length));
    } catch {
      return null;
    }
  },
  setItem(key: string, value: string): void {
    document.cookie = `${key}=${encodeURIComponent(value)}; domain=.tryeaseful.com; path=/; max-age=34560000; SameSite=Lax; Secure`;
  },
  removeItem(key: string): void {
    document.cookie = `${key}=; domain=.tryeaseful.com; path=/; max-age=0; SameSite=Lax; Secure`;
  },
};

export const supabase = createClient(supabaseUrl, anonKey, {
  global: {
    headers: { apikey: anonKey },
  },
  auth: {
    storage: onProductionDomain ? cookieStorage : window.localStorage,
  },
});
