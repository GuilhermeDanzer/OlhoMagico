import type {
  Property,
  PropertyRatingsSummary,
  Review,
} from "@/lib/supabase/types";

/** Dados retornados pela camada de banco para renderizar a página do imóvel. */
export interface PropertyPageData {
  property: Property | null;
  ratingsSummary: PropertyRatingsSummary | null;
  reviews: Review[];
}

/** Endereço/imóvel selecionado na barra de busca do Google Places. */
export interface SelectedPlace {
  placeId: string;
  formattedAddress: string;
  name: string;
  latitude: number;
  longitude: number;
}

/** Payload recebido pela Server Action ao criar uma avaliação. */
export interface CreateReviewInput {
  placeId: string;
  formattedAddress: string;
  name: string;
  latitude: number;
  longitude: number;
  infraestrutura: number;
  isolamentoAcustico: number;
  luzSolar: number;
  texto: string;
  anonymousUserId: string;
}

export type ReviewActionResult =
  | { success: true }
  | { success: false; error: string };
