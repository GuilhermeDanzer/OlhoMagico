import type { PropertyPageData } from "@/lib/domain/types";
import { createClient } from "@/lib/supabase/server";

/**
 * Busca imóvel, médias e avaliações para a página ISR.
 * Três queries em paralelo — o cache é controlado por `revalidate` na page.tsx.
 */
export async function getPropertyPageData(
  placeId: string
): Promise<PropertyPageData> {
  const supabase = createClient();

  const [propertyResult, summaryResult, reviewsResult] = await Promise.all([
    supabase.from("properties").select("*").eq("place_id", placeId).maybeSingle(),
    supabase
      .from("property_ratings_summary")
      .select("*")
      .eq("place_id", placeId)
      .maybeSingle(),
    supabase
      .from("reviews")
      .select("*")
      .eq("place_id", placeId)
      .order("created_at", { ascending: false }),
  ]);

  if (propertyResult.error) {
    throw new Error(propertyResult.error.message);
  }
  if (summaryResult.error) {
    throw new Error(summaryResult.error.message);
  }
  if (reviewsResult.error) {
    throw new Error(reviewsResult.error.message);
  }

  return {
    property: propertyResult.data,
    ratingsSummary: summaryResult.data,
    reviews: reviewsResult.data ?? [],
  };
}
