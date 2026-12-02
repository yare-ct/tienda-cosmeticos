//app/admin/nuevo/page.tsx
// Página con el formulario para agregar un cosmético

import CosmeticoForm from "../components/CosmeticoForm";

export default function NuevoPage() {
  return (
    <main className="min-h-screen bg-[#fdf8f6] px-6 py-10">
      <div className="mx-auto max-w-xl rounded-3xl border border-black bg-white p-8">
        <h1 className="text-2xl font-bold text-stone-800">Agregar producto</h1>
        <p className="mb-6 text-stone-500">Llena los datos del nuevo cosmético</p>
        <CosmeticoForm />
      </div>
    </main>
  );
}