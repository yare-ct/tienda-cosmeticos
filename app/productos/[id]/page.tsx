//app/productos/[id]/page.tsx
// Página con el detalle de un cosmético

import Link from "next/link";
import { notFound } from "next/navigation";
import { getCosmeticoById } from "@/lib/DataSource";

export default async function ProductoPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    // El id viene de la URL: /productos/5 -> id = "5"
    const { id } = await params;

    // Busca el cosmético en Supabase
    const cosmetico = await getCosmeticoById(Number(id));

    // Si no existe, muestra la página 404
    if (!cosmetico) {
        notFound();
    }

    const precio = cosmetico.precio.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN",
    });

    return (
        <main className="min-h-screen bg-[#fce4ec] px-6 py-10">
            <div className="mx-auto max-w-5xl">
                {/* Botón para regresar */}
                <Link
                    href="/"
                    className="mb-6 inline-block rounded-full border border-rose-200 bg-white px-4 py-2 text-sm text-rose-600 hover:bg-rose-50"
                >
                    ← Volver a la tienda
                </Link>

                <div className="grid gap-8 rounded-3xl border border-black bg-white p-6 md:grid-cols-2 md:p-10">
                    {/* Imagen grande */}
                    <div className="flex aspect-square items-center justify-center rounded-2xl bg-rose-50 p-8">
                        <img
                            src={cosmetico.imagen}
                            alt={cosmetico.nombre}
                            className="h-full w-full object-contain"
                        />
                    </div>

                    {/* Información completa */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-3xl font-bold text-stone-800">{cosmetico.nombre}</h1>

                        <div className="flex items-center gap-2">
                            <span className="text-xl text-amber-500">★</span>
                            <span className="font-medium text-stone-700">{cosmetico.calificacion}</span>
                            <span className="text-stone-400">·</span>
                            <span className="text-stone-500">{cosmetico.vendidos} vendidos</span>
                        </div>

                        <p className="text-4xl font-bold text-rose-600">{precio} MXN</p>

                        <div>
                            <h2 className="mb-2 font-semibold text-stone-800">Descripción</h2>
                            <p className="leading-relaxed text-stone-600">{cosmetico.descripcion}</p>
                        </div>

                        {/* Botones de compra (solo diseño) */}
                        <div className="mt-4 flex flex-wrap gap-3">
                            <button className="rounded-full bg-rose-600 px-8 py-3 font-medium text-white hover:bg-rose-700">
                                Comprar
                            </button>
                            <button className="rounded-full border border-rose-600 px-8 py-3 font-medium text-rose-600 hover:bg-rose-50">
                                Agregar al carrito
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}