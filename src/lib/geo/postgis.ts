/**
 * Converte coordenadas GPS para o formato WKT aceito pelo PostGIS via Supabase.
 *
 * PostGIS armazena pontos como GEOGRAPHY(POINT, 4326):
 * - SRID 4326 = sistema WGS84 (padrão de lat/lng do Google Maps)
 * - A ordem dos eixos em WKT é (longitude latitude), não (lat, lng)
 *
 * Exemplo: São Paulo (~ -23.55, -46.63) → "SRID=4326;POINT(-46.63 -23.55)"
 */
export function buildGeographyPointWkt(
  latitude: number,
  longitude: number
): string {
  return `SRID=4326;POINT(${longitude} ${latitude})`;
}
