"use server";

import { revalidatePath } from "next/cache";
import type {
  CreateReviewInput,
  ReviewActionResult,
} from "@/lib/domain/types";
import { savePropertyAndReview } from "@/lib/properties/save-property-and-review";
import { buildImovelPagePath } from "@/lib/routes/imovel-path";
import { sanitizeReviewText } from "@/lib/reviews/sanitize-review-text";
import { validateCreateReviewInput } from "@/lib/reviews/validate-review-input";

/**
 * Server Action: orquestra validação, sanitização e persistência.
 * Não contém JSX — toda UI fica nos componentes cliente/servidor.
 */
export async function upsertPropertyAndCreateReview(
  input: CreateReviewInput
): Promise<ReviewActionResult> {
  const sanitizedReviewText = await sanitizeReviewText(input.texto);

  const validationError = validateCreateReviewInput(input, sanitizedReviewText);
  if (validationError) {
    return { success: false, error: validationError };
  }

  const { error } = await savePropertyAndReview(input, sanitizedReviewText);
  if (error) {
    return { success: false, error };
  }

  // Invalida o cache ISR da página deste imóvel
  revalidatePath(buildImovelPagePath(input.placeId));

  return { success: true };
}
