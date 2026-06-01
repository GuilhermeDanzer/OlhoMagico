import { buildGeographyPointWkt } from "@/lib/geo/postgis";
import type { CreateReviewInput } from "@/lib/domain/types";
import { createServiceClient } from "@/lib/supabase/server";

/**
 * Persiste o imóvel (upsert por place_id) e insere a avaliação.
 * Usa service role — chamado apenas a partir de Server Actions.
 */
export async function savePropertyAndReview(
  input: CreateReviewInput,
  sanitizedReviewText: string
): Promise<{ error: string | null }> {
  const supabase = createServiceClient();

  const { error: propertyError } = await supabase.from("properties").upsert(
    {
      place_id: input.placeId,
      formatted_address: input.formattedAddress,
      name: input.name || null,
      // PostGIS espera WKT com longitude antes de latitude (ver lib/geo/postgis.ts)
      location: buildGeographyPointWkt(input.latitude, input.longitude),
    },
    { onConflict: "place_id" }
  );

  if (propertyError) {
    return { error: propertyError.message };
  }

  const { error: reviewError } = await supabase.from("reviews").insert({
    place_id: input.placeId,
    infraestrutura: input.infraestrutura,
    isolamento_acustico: input.isolamentoAcustico,
    luz_solar: input.luzSolar,
    texto: sanitizedReviewText,
    anonymous_user_id: input.anonymousUserId,
  });

  if (reviewError) {
    return { error: reviewError.message };
  }

  return { error: null };
}
