import type { Metadata } from "next";
import type { PropertyPageData } from "@/lib/domain/types";
import { formatRating } from "@/lib/utils";

const FALLBACK_METADATA: Metadata = {
  title: "Imóvel | Olho Mágico",
  description: "Avaliações de quem já morou neste imóvel.",
};

/** Monta title/description para SEO a partir dos dados do imóvel. */
export function buildPropertyPageMetadata(
  pageData: PropertyPageData
): Metadata {
  const { property, ratingsSummary } = pageData;

  if (!property) {
    return FALLBACK_METADATA;
  }

  const pageTitle = property.name
    ? `${property.name} — Avaliações | Olho Mágico`
    : `Avaliações — ${property.formatted_address} | Olho Mágico`;

  const totalReviews = ratingsSummary?.total_reviews ?? 0;
  const averageOverallRating = ratingsSummary?.avg_geral;

  const pageDescription =
    totalReviews > 0 && averageOverallRating != null
      ? `Nota ${formatRating(Number(averageOverallRating))}/5 com ${totalReviews} avaliação(ões). Infraestrutura, isolamento acústico e luz solar.`
      : `Veja avaliações de inquilinos sobre ${property.formatted_address}.`;

  return {
    title: pageTitle,
    description: pageDescription,
  };
}
