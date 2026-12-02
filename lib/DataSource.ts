//lib/DataSource.ts
// Funciones para leer y guardar cosméticos en Supabase

import { createClient } from "@/lib/supabase/server";

// Tipo con las columnas de la tabla cosmeticos
export interface Cosmetico {
  id: number;
  created_at: string;
  nombre: string;
  imagen: string;
  descripcion: string;
  vendidos: number;
  precio: number;
  calificacion: number;
}

// OBTENER TODOS LOS COSMÉTICOS
export async function getCosmeticos(): Promise<Cosmetico[]> {
  const supabase = await createClient();

  // Trae todas las columnas, ordenados del más nuevo al más viejo
  const { data, error } = await supabase
    .from("cosmeticos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Error al obtener cosméticos: ${error.message}`);
  }

  return data as Cosmetico[];
}

// AGREGAR UN COSMÉTICO
// Omit quita id y created_at porque Supabase los pone solos
export async function crearCosmetico(
  cosmetico: Omit<Cosmetico, "id" | "created_at">
): Promise<void> {
  const supabase = await createClient();

  const { error } = await supabase.from("cosmeticos").insert(cosmetico);

  if (error) {
    throw new Error(`Error al agregar cosmético: ${error.message}`);
  }
}

// OBTENER UN COSMÉTICO POR ID
export async function getCosmeticoById(id: number): Promise<Cosmetico | null> {
  const supabase = await createClient();

  // Busca el cosmético cuyo id sea igual al de la URL
  const { data, error } = await supabase
    .from("cosmeticos")
    .select("*")
    .eq("id", id)
    .single();

  // Si no existe, regresa null
  if (error) {
    return null;
  }

  return data as Cosmetico;
}