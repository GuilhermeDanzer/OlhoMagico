import type { Review } from "@/lib/supabase/types";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const formattedDate = new Date(review.created_at).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="rounded-lg border bg-card p-5">
      <div className="mb-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
        <span>Infraestrutura: {review.infraestrutura}/5</span>
        <span>Isolamento: {review.isolamento_acustico}/5</span>
        <span>Luz solar: {review.luz_solar}/5</span>
        <span>{formattedDate}</span>
      </div>
      <p className="whitespace-pre-wrap text-sm leading-relaxed">{review.texto}</p>
    </article>
  );
}
