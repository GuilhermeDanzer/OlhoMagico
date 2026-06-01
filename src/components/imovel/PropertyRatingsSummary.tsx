import { formatRating } from "@/lib/utils";

interface RatingBadgeProps {
  label: string;
  value: number | null;
}

function RatingBadge({ label, value }: RatingBadgeProps) {
  return (
    <div className="rounded-lg border bg-card p-4 text-center">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{formatRating(value)}</p>
    </div>
  );
}

interface PropertyRatingsSummaryProps {
  averageOverallRating: number | null;
  averageInfrastructureRating: number | null;
  averageSoundInsulationRating: number | null;
  averageSunlightRating: number | null;
}

export function PropertyRatingsSummary({
  averageOverallRating,
  averageInfrastructureRating,
  averageSoundInsulationRating,
  averageSunlightRating,
}: PropertyRatingsSummaryProps) {
  return (
    <section
      className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4"
      aria-label="Médias das avaliações"
    >
      <RatingBadge label="Geral" value={averageOverallRating} />
      <RatingBadge label="Infraestrutura" value={averageInfrastructureRating} />
      <RatingBadge label="Isolamento" value={averageSoundInsulationRating} />
      <RatingBadge label="Luz solar" value={averageSunlightRating} />
    </section>
  );
}
