"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader } from "@googlemaps/js-api-loader";
import { Search } from "lucide-react";
import type { SelectedPlace } from "@/lib/domain/types";
import {
  extractSelectedPlaceFromGooglePlace,
  readPlacePredictionFromSelectEvent,
} from "@/lib/google-places/extract-selected-place";
import { buildImovelPagePath } from "@/lib/routes/imovel-path";
import { cn } from "@/lib/utils";

export interface PlacesSearchBarProps {
  onPlaceSelect?: (selectedPlace: SelectedPlace) => void;
  navigateOnSelect?: boolean;
  placeholder?: string;
  className?: string;
}

/**
 * UI da barra de busca. A lógica de extração do place_id fica em
 * lib/google-places/extract-selected-place.ts — este componente só
 * inicializa o widget e reage à seleção do usuário.
 */
export function PlacesSearchBar({
  onPlaceSelect,
  navigateOnSelect = true,
  placeholder = "Busque um apartamento ou condomínio…",
  className,
}: PlacesSearchBarProps) {
  const router = useRouter();
  const autocompleteContainerRef = useRef<HTMLDivElement>(null);
  const autocompleteElementRef =
    useRef<google.maps.places.PlaceAutocompleteElement | null>(null);

  const [isGooglePlacesLoading, setIsGooglePlacesLoading] = useState(true);
  const [searchErrorMessage, setSearchErrorMessage] = useState<string | null>(
    null
  );

  const handleAutocompleteSelect = useCallback(
    async (selectEvent: Event) => {
      const placePrediction = readPlacePredictionFromSelectEvent(selectEvent);
      if (!placePrediction) return;

      try {
        const googlePlace = placePrediction.toPlace();

        // place.id só fica disponível após fetchFields — ver lib/google-places
        await googlePlace.fetchFields({
          fields: ["id", "displayName", "formattedAddress", "location"],
        });

        const selectedPlace = extractSelectedPlaceFromGooglePlace(googlePlace);
        if (!selectedPlace) {
          setSearchErrorMessage(
            "Não foi possível obter os dados completos do endereço."
          );
          return;
        }

        onPlaceSelect?.(selectedPlace);

        if (navigateOnSelect) {
          router.push(buildImovelPagePath(selectedPlace.placeId));
        }
      } catch (error) {
        console.error(error);
        setSearchErrorMessage("Erro ao processar o endereço selecionado.");
      }
    },
    [navigateOnSelect, onPlaceSelect, router]
  );

  useEffect(() => {
    const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (!googleMapsApiKey) {
      setSearchErrorMessage("NEXT_PUBLIC_GOOGLE_MAPS_API_KEY não configurada.");
      setIsGooglePlacesLoading(false);
      return;
    }

    const resolvedGoogleMapsApiKey = googleMapsApiKey;
    let isEffectCancelled = false;

    async function mountGooglePlacesAutocomplete() {
      try {
        const loader = new Loader({
          apiKey: resolvedGoogleMapsApiKey,
          version: "weekly",
        });

        await loader.importLibrary("places");

        if (isEffectCancelled || !autocompleteContainerRef.current) return;

        const autocompleteElement = new google.maps.places.PlaceAutocompleteElement(
          {
            includedRegionCodes: ["br"],
          }
        );

        autocompleteElement.placeholder = placeholder;
        autocompleteElement.className = cn(
          "w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        );

        autocompleteElement.addEventListener(
          "gmp-select",
          handleAutocompleteSelect
        );

        autocompleteContainerRef.current.innerHTML = "";
        autocompleteContainerRef.current.appendChild(autocompleteElement);
        autocompleteElementRef.current = autocompleteElement;
        setIsGooglePlacesLoading(false);
      } catch (error) {
        console.error(error);
        if (!isEffectCancelled) {
          setSearchErrorMessage("Falha ao carregar o Google Places.");
          setIsGooglePlacesLoading(false);
        }
      }
    }

    mountGooglePlacesAutocomplete();

    return () => {
      isEffectCancelled = true;
      autocompleteElementRef.current?.removeEventListener(
        "gmp-select",
        handleAutocompleteSelect
      );
    };
  }, [handleAutocompleteSelect, placeholder]);

  return (
    <div className={cn("relative w-full max-w-2xl", className)}>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <div
        ref={autocompleteContainerRef}
        className={cn(
          "min-h-10 w-full pl-9",
          isGooglePlacesLoading && "animate-pulse rounded-md bg-muted"
        )}
        aria-busy={isGooglePlacesLoading}
        aria-label="Busca de endereços"
      />
      {searchErrorMessage && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {searchErrorMessage}
        </p>
      )}
    </div>
  );
}
