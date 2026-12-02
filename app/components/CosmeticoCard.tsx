//app/components/CosmeticoCard.tsx
// Diseño de una tarjeta de producto

import Link from "next/link";
import { Cosmetico } from "@/lib/DataSource";

interface Props {
  cosmetico: Cosmetico;
}

export default function CosmeticoCard({ cosmetico }: Props) {
  // Precio con formato de pesos: $405.00
  const precio = cosmetico.precio.toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
  });

  return (
    // Link: al tocar la tarjeta lleva al detalle del producto
    <Link href={`/productos/${cosmetico.id}`}>
      <article className="h-full overflow-hidden rounded-3xl border border-black bg-white shadow-sm">
        {/* Imagen del producto */}
        <div className="flex aspect-square items-center justify-center bg-rose-50 p-6">
          <img
            src={cosmetico.imagen}
            alt={cosmetico.nombre}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Información del producto */}
        <div className="flex flex-col gap-2 p-5">
          <h3 className="line-clamp-2 font-semibold text-stone-800">
            {cosmetico.nombre}
          </h3>

          <p className="line-clamp-2 text-sm text-stone-500">
            {cosmetico.descripcion}
          </p>

          {/* Calificación y vendidos */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-amber-500">★</span>
            <span className="font-medium text-stone-700">
              {cosmetico.calificacion}
            </span>
            <span className="text-stone-400">·</span>
            <span className="text-stone-500">{cosmetico.vendidos} vendidos</span>
          </div>

          <p className="mt-1 text-2xl font-bold text-rose-600">{precio} MXN</p>
        </div>
      </article>
    </Link>
  );
}