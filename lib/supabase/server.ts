//lib/supabase/server.ts
// Crea la conexión (cliente) con Supabase para usarla en el servidor

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// URL y llave de Supabase, se leen del archivo .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export async function createClient() {
  // Lee las cookies de la petición
  const cookieStore = await cookies();

  // Crea el cliente con la URL y la llave
  return createServerClient(supabaseUrl!, supabaseKey!, {
    // Supabase usa las cookies para manejar la sesión
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Se ignora si se llama desde una página (Server Component)
        }
      },
    },
  });
}