//services/cosmeticos-service.ts
// Funciones para consumir los endpoints de /api/cosmeticos

import { Cosmetico } from "@/lib/DataSource";

// Agregar un cosmético
// POST /api/cosmeticos
export async function saveCosmetico(
  cosmetico: Omit<Cosmetico, "id" | "created_at">
) {
  // La ruta va sin localhost: el navegador la completa solo
  const response = await fetch("/api/cosmeticos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cosmetico),
  });

  if (!response.ok) {
    throw new Error(`Error al guardar el cosmético: ${response.status}`);
  }

  // Retornar la respuesta de la API
  return await response.json();
}