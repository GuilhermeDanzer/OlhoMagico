import type { Review } from "@/lib/supabase/types";
import { ReviewCard } from "./ReviewCard";

interface ReviewsListProps {
  reviews: Review[];
}

export function ReviewsList({ reviews }: ReviewsListProps) {
  return (
    <section aria-label="Lista de avaliações" className="space-y-4">
      <h2 className="text-xl font-semibold">Avaliações</h2>

      {reviews.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Nenhuma avaliação encontrada no banco de dados.
        </p>
      ) : (
        reviews.map((review) => <ReviewCard key={review.id} review={review} />)
      )}
    </section>
  );
}
