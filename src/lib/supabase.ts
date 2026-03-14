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
 */
export const supabase = createClient(supabaseUrl, anonKey, {
  global: {
    headers: { apikey: anonKey },
  },
});
