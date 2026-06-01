import type { SelectedPlace } from "@/lib/domain/types";

/**
 * Extrai os campos necessários de um Place retornado pela Google Places API (New).
 *
 * Fluxo da API:
 * 1. Usuário seleciona sugestão → evento `gmp-select` traz um PlacePrediction
 * 2. `toPlace()` converte a predição em Place (objeto enriquecível)
 * 3. `fetchFields()` busca detalhes — o place_id fica em `place.id` (não `place_id`)
 *
 * Retorna null se algum campo obrigatório estiver ausente.
 */
export function extractSelectedPlaceFromGooglePlace(
  place: google.maps.places.Place
): SelectedPlace | null {
  const placeId = place.id;
  const formattedAddress = place.formattedAddress;
  const location = place.location;

  if (!placeId || !formattedAddress || !location) {
    return null;
  }

  return {
    placeId,
    formattedAddress,
    name: place.displayName ?? formattedAddress,
    latitude: location.lat(),
    longitude: location.lng(),
  };
}

/**
 * Lê o PlacePrediction do evento `gmp-select` emitido pelo PlaceAutocompleteElement.
 * O payload fica em `event.detail`, seguindo o padrão de CustomEvent do Google Maps JS.
 */
export function readPlacePredictionFromSelectEvent(
  event: Event
): google.maps.places.PlacePrediction | null {
  const selectEvent = event as CustomEvent<{
    placePrediction: google.maps.places.PlacePrediction;
  }>;

  return selectEvent.detail?.placePrediction ?? null;
}
