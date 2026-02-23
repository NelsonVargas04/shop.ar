import { NextResponse } from "next/server";
import { apiClient } from "@/services/api-client";

export async function GET() {
  try {
    // Obtener categorías
    const categories = await apiClient.getEscuelajsCategories();
    
    // Obtener productos para análisis
    const products = await apiClient.getEscuelajsProducts(50);

    // Agrupar por categoría
    const categoryMap: { [key: string]: number } = {};
    products.forEach((p: any) => {
      const catName = p.category.name;
      categoryMap[catName] = (categoryMap[catName] || 0) + 1;
    });

    return NextResponse.json({
      categories: categories.map((c: any) => c.name),
      categoryMap,
      sampleProducts: products.slice(0, 5).map((p: any) => ({
        title: p.title,
        category: p.category.name,
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
