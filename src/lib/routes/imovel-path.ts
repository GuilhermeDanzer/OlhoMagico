/**
 * Rotas dinâmicas do App Router recebem `place_id` já codificado na URL.
 * O Google place_id pode conter caracteres especiais (ex.: "ChIJ…"),
 * então sempre usamos encodeURIComponent ao montar links e decode ao ler params.
 */
export function buildImovelPagePath(placeId: string): string {
  return `/imovel/${encodeURIComponent(placeId)}`;
}

export function decodePlaceIdFromRouteParam(routePlaceId: string): string {
  return decodeURIComponent(routePlaceId);
}
