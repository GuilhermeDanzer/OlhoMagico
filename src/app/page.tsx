import type { Metadata } from "next";
import { PlacesSearchBar } from "@/components/search/PlacesSearchBar";

export const metadata: Metadata = {
  title: "Olho Mágico — Avalie onde você mora",
  description:
    "Plataforma brasileira onde inquilinos avaliam apartamentos e condomínios. Transparência para quem vai alugar ou comprar.",
};

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-2xl space-y-8 text-center">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Olho Mágico
          </h1>
          <p className="text-lg text-muted-foreground">
            Descubra como é morar em um imóvel antes de assinar o contrato.
          </p>
        </div>

        <PlacesSearchBar navigateOnSelect />
      </div>
    </main>
  );
}
