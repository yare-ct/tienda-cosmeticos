//app/admin/components/CosmeticoForm.tsx
// Formulario para agregar un cosmético
"use client";

import { SyntheticEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { saveCosmetico } from "@/services/cosmeticos-service";

// Estilo que comparten todos los campos
const campo =
  "w-full rounded-xl border border-stone-300 bg-white px-4 py-2 text-stone-800 focus:border-rose-500 focus:outline-none";
const etiqueta = "flex flex-col gap-1 text-sm font-medium text-stone-700";

export default function CosmeticoForm() {
  const router = useRouter();

  function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    // Evita que la página se recargue
    e.preventDefault();

    // Lee los campos del formulario por su name
    const formData = new FormData(e.currentTarget);
    const datos = Object.fromEntries(formData);

    // Convierte los números (FormData los da como texto)
    const cosmetico = {
      nombre: String(datos.nombre),
      imagen: String(datos.imagen),
      descripcion: String(datos.descripcion),
      vendidos: Number(datos.vendidos),
      precio: Number(datos.precio),
      calificacion: Number(datos.calificacion),
    };

    // Lo manda a la API por medio del servicio
    saveCosmetico(cosmetico)
      .then(() => {
        alert("Producto guardado");
        // Regresa a la tabla
        router.push("/admin");
        router.refresh();
      })
      .catch((error) => {
        alert(`Error al guardar: ${error.message}`);
      });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* required = obligatorio, minLength = mínimo de letras */}
      <label className={etiqueta}>
        Nombre
        <input
          name="nombre"
          required
          minLength={3}
          placeholder="Labial mate Rosa Nude"
          className={campo}
        />
      </label>

      {/* type="url" = tiene que ser un link */}
      <label className={etiqueta}>
        Imagen (URL)
        <input
          name="imagen"
          type="url"
          required
          placeholder="https://..."
          className={campo}
        />
      </label>

      <label className={etiqueta}>
        Descripción
        <textarea
          name="descripcion"
          required
          minLength={10}
          rows={3}
          placeholder="Describe el producto"
          className={campo}
        />
      </label>

      {/* pattern = solo deja escribir números con ese formato */}
      <label className={etiqueta}>
        Precio
        <input
          name="precio"
          inputMode="decimal"
          required
          pattern="^\d+(\.\d{1,2})?$"
          title="Escribe solo números, por ejemplo 389 o 389.50"
          placeholder="389"
          className={campo}
        />
      </label>

      <label className={etiqueta}>
        Vendidos
        <input
          name="vendidos"
          inputMode="numeric"
          required
          pattern="^\d+$"
          title="Escribe solo números enteros, por ejemplo 120"
          placeholder="0"
          className={campo}
        />
      </label>

      <label className={etiqueta}>
        Calificación
        <input
          name="calificacion"
          inputMode="decimal"
          required
          pattern="^([0-4](\.\d)?|5(\.0)?)$"
          title="Escribe un número del 0 al 5, por ejemplo 4.5"
          placeholder="4.5"
          className={campo}
        />
      </label>

      <div className="mt-2 flex gap-3">
        <button
          type="submit"
          className="rounded-full bg-rose-600 px-6 py-2 font-medium text-white hover:bg-rose-700"
        >
          Guardar producto
        </button>
        <Link
          href="/admin"
          className="rounded-full border border-stone-300 px-6 py-2 text-stone-600 hover:bg-stone-50"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}