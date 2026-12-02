//app/page.tsx
// Página pública de la tienda

import Link from "next/link";
import { getCosmeticos } from "@/lib/DataSource";
import CosmeticoCard from "./components/CosmeticoCard";

export default async function Home() {
  // Trae los cosméticos desde Supabase
  const cosmeticos = await getCosmeticos();

  return (
    <main className="min-h-screen bg-[#fce4ec]">
      {/* Encabezado */}
      <header className="border-b border-rose-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold text-rose-600">Tienda de Cosméticos Yareli CT🌸</span>
          <Link
            href="/admin"
            className="rounded-full border border-rose-200 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50"
          >
            Administrar
          </Link>
        </div>
      </header>

      {/* Bienvenida */}
      <section className="mx-auto max-w-6xl px-6 py-12 text-center">
        <h1 className="text-4xl font-bold text-stone-800">Belleza para cada día</h1>
        <p className="mt-3 text-stone-500">
          Maquillaje y cuidado de la piel de tus marcas favoritas
        </p>
      </section>

      {/* Lista de productos */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        {cosmeticos.length === 0 ? (
          <p className="text-center text-stone-500">Todavía no hay productos.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cosmeticos.map((cosmetico) => (
              <CosmeticoCard key={cosmetico.id} cosmetico={cosmetico} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}