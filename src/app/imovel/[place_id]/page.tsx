import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmptyRatingsPrompt } from "@/components/imovel/EmptyRatingsPrompt";
import { PropertyHeader } from "@/components/imovel/PropertyHeader";
import { PropertyRatingsSummary } from "@/components/imovel/PropertyRatingsSummary";
import { ReviewsList } from "@/components/imovel/ReviewsList";
import { buildPropertyPageMetadata } from "@/lib/properties/build-property-page-metadata";
import { getPropertyPageData } from "@/lib/properties/get-property-page-data";
import {
  decodePlaceIdFromRouteParam,
} from "@/lib/routes/imovel-path";

/**
 * ISR: a página é gerada estaticamente e revalidada a cada hora.
 * Reduz chamadas ao Supabase sem sacrificar SEO (HTML pré-renderizado).
 */
export const revalidate = 3600;

interface ImovelPageProps {
  params: { place_id: string };
}

export async function generateMetadata({
  params,
}: ImovelPageProps): Promise<Metadata> {
  const placeId = decodePlaceIdFromRouteParam(params.place_id);

  try {
    const pageData = await getPropertyPageData(placeId);
    return buildPropertyPageMetadata(pageData);
  } catch {
    return {
      title: "Imóvel | Olho Mágico",
      description: "Avaliações de quem já morou neste imóvel.",
    };
  }
}

export default async function ImovelPage({ params }: ImovelPageProps) {
  // place_id vem da URL dinâmica /imovel/[place_id] — pode conter caracteres especiais
  const placeId = decodePlaceIdFromRouteParam(params.place_id);

  if (!placeId) {
    notFound();
  }

  const { property, ratingsSummary, reviews } =
    await getPropertyPageData(placeId);

  const displayName =
    property?.name ?? property?.formatted_address ?? "Endereço selecionado";
  const formattedAddress = property?.formatted_address ?? placeId;
  const totalReviews = ratingsSummary?.total_reviews ?? reviews.length;
  const hasRatingsSummary = ratingsSummary != null && totalReviews > 0;

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-10">
      <PropertyHeader
        displayName={displayName}
        formattedAddress={formattedAddress}
        totalReviews={totalReviews}
      />

      {hasRatingsSummary ? (
        <PropertyRatingsSummary
          averageOverallRating={
            ratingsSummary.avg_geral != null
              ? Number(ratingsSummary.avg_geral)
              : null
          }
          averageInfrastructureRating={
            ratingsSummary.avg_infraestrutura != null
              ? Number(ratingsSummary.avg_infraestrutura)
              : null
          }
          averageSoundInsulationRating={
            ratingsSummary.avg_isolamento_acustico != null
              ? Number(ratingsSummary.avg_isolamento_acustico)
              : null
          }
          averageSunlightRating={
            ratingsSummary.avg_luz_solar != null
              ? Number(ratingsSummary.avg_luz_solar)
              : null
          }
        />
      ) : (
        <EmptyRatingsPrompt />
      )}

      <ReviewsList reviews={reviews} />
    </main>
  );
}
