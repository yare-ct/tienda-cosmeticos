//app/api/cosmeticos/route.ts
// Endpoints para leer y agregar cosméticos

import { getCosmeticos, crearCosmetico } from "@/lib/DataSource";

// GET /api/cosmeticos
// Regresa la lista de todos los cosméticos
export async function GET() {
  const cosmeticos = await getCosmeticos();
  return Response.json(cosmeticos);
}

// POST /api/cosmeticos
// Agrega un cosmético con los datos que vienen en el body
export async function POST(request: Request) {
  // Leer el body
  const body = await request.json();

  // Guardarlo en Supabase
  await crearCosmetico(body);

  // Responder que se agregó
  return Response.json({
    status: "success",
    message: "Cosmético agregado",
  });
}