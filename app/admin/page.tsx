//app/admin/page.tsx
// Dashboard: tabla con todos los cosméticos

import Link from "next/link";
import { getCosmeticos } from "@/lib/DataSource";

export default async function AdminPage() {
  // Trae los cosméticos desde Supabase
  const cosmeticos = await getCosmeticos();

  return (
    <main className="min-h-screen bg-[#fdf8f6] px-6 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Encabezado con botones */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-stone-800">Administrar productos</h1>
            <p className="text-stone-500">{cosmeticos.length} productos en la tienda</p>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="rounded-full border border-rose-200 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50">
              Ver tienda
            </Link>
            <Link href="/admin/nuevo" className="rounded-full bg-rose-600 px-5 py-2 text-sm font-medium text-white hover:bg-rose-700">
              + Agregar producto
            </Link>
          </div>
        </div>

        {/* Tabla de productos */}
        <div className="overflow-x-auto rounded-2xl border border-black bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-rose-50 text-stone-600">
              <tr>
                <th className="p-4">Imagen</th>
                <th className="p-4">Nombre</th>
                <th className="p-4">Precio</th>
                <th className="p-4">Vendidos</th>
                <th className="p-4">Calificación</th>
              </tr>
            </thead>
            <tbody>
              {cosmeticos.map((c) => (
                <tr key={c.id} className="border-t border-rose-100">
                  <td className="p-4">
                    <img src={c.imagen} alt={c.nombre} className="h-14 w-14 rounded-lg bg-rose-50 object-contain" />
                  </td>
                  <td className="p-4 font-medium text-stone-800">{c.nombre}</td>
                  <td className="p-4 text-rose-600">${c.precio} MXN</td>
                  <td className="p-4 text-stone-600">{c.vendidos}</td>
                  <td className="p-4 text-stone-600">★ {c.calificacion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}