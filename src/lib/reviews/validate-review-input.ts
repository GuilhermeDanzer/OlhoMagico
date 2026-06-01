import type { CreateReviewInput } from "@/lib/domain/types";

const MIN_REVIEW_TEXT_LENGTH = 10;
const MAX_REVIEW_TEXT_LENGTH = 5000;
const MIN_SCORE = 1;
const MAX_SCORE = 5;

const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isScoreInValidRange(score: number): boolean {
  return Number.isInteger(score) && score >= MIN_SCORE && score <= MAX_SCORE;
}

function isAnonymousUserIdValid(anonymousUserId: string): boolean {
  return UUID_V4_PATTERN.test(anonymousUserId);
}

/** Valida o payload da avaliação antes de chamar o Supabase. Retorna mensagem de erro ou null. */
export function validateCreateReviewInput(
  input: CreateReviewInput,
  sanitizedText: string
): string | null {
  if (!input.placeId || !input.formattedAddress.trim()) {
    return "Endereço inválido.";
  }

  if (
    !isScoreInValidRange(input.infraestrutura) ||
    !isScoreInValidRange(input.isolamentoAcustico) ||
    !isScoreInValidRange(input.luzSolar)
  ) {
    return "Notas devem ser inteiros entre 1 e 5.";
  }

  if (!isAnonymousUserIdValid(input.anonymousUserId)) {
    return "Identificador anônimo inválido.";
  }

  if (sanitizedText.length < MIN_REVIEW_TEXT_LENGTH) {
    return "A avaliação deve ter pelo menos 10 caracteres.";
  }

  if (sanitizedText.length > MAX_REVIEW_TEXT_LENGTH) {
    return "A avaliação excede o limite de caracteres.";
  }

  return null;
}
