import { createClient } from "@supabase/supabase-js";

const supabaseUrl = String(import.meta.env.VITE_SUPABASE_URL || "")
  .trim()
  .replace(/\/+$/, "");

const supabaseKey = String(
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    import.meta.env.VITE_SUPABASE_ANON_KEY ||
    ""
).trim();

const configuracaoValida = Boolean(supabaseUrl && supabaseKey);

if (!configuracaoValida) {
  console.warn(
    "Pulsan: VITE_SUPABASE_URL ou chave pública do Supabase (VITE_SUPABASE_PUBLISHABLE_KEY / VITE_SUPABASE_ANON_KEY) não encontrada nas variáveis de ambiente."
  );
}

const storageSeguro =
  typeof window !== "undefined" && window.localStorage
    ? window.localStorage
    : undefined;

export const supabase = configuracaoValida
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        ...(storageSeguro ? { storage: storageSeguro } : {}),
      },
    })
  : null;

export const supabaseDisponivel = Boolean(supabase);

export function obterClienteSupabase() {
  return supabase;
}

export default supabase;