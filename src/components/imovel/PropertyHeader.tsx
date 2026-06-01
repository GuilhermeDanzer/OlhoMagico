interface PropertyHeaderProps {
  displayName: string;
  formattedAddress: string;
  totalReviews: number;
}

export function PropertyHeader({
  displayName,
  formattedAddress,
  totalReviews,
}: PropertyHeaderProps) {
  const reviewCountLabel =
    totalReviews === 1 ? "1 avaliação" : `${totalReviews} avaliações`;

  return (
    <header className="mb-8 space-y-2">
      <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
        Imóvel
      </p>
      <h1 className="text-3xl font-bold tracking-tight">{displayName}</h1>
      <p className="text-muted-foreground">{formattedAddress}</p>
      <p className="text-sm text-muted-foreground">{reviewCountLabel}</p>
    </header>
  );
}
