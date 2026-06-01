-- =============================================================================
-- Olho Mágico — Schema inicial
-- Glassdoor para imóveis: avaliações de apartamentos e condomínios
-- =============================================================================

-- PostGIS para consultas geoespaciais (proximidade, mapas, etc.)
CREATE EXTENSION IF NOT EXISTS postgis;

-- -----------------------------------------------------------------------------
-- properties — imóvel identificado pelo Google place_id
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.properties (
  place_id          TEXT PRIMARY KEY,
  formatted_address TEXT NOT NULL,
  name              TEXT,
  -- SRID 4326 = WGS84 (lat/lng padrão GPS)
  location          GEOGRAPHY(POINT, 4326) NOT NULL,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_properties_location
  ON public.properties USING GIST (location);

COMMENT ON TABLE public.properties IS
  'Imóveis cadastrados via Google Places. PK = place_id do Google.';

-- -----------------------------------------------------------------------------
-- reviews — avaliações anônimas vinculadas ao imóvel
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.reviews (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  place_id            TEXT NOT NULL REFERENCES public.properties (place_id) ON DELETE CASCADE,
  infraestrutura      SMALLINT NOT NULL CHECK (infraestrutura BETWEEN 1 AND 5),
  isolamento_acustico SMALLINT NOT NULL CHECK (isolamento_acustico BETWEEN 1 AND 5),
  luz_solar           SMALLINT NOT NULL CHECK (luz_solar BETWEEN 1 AND 5),
  texto               TEXT NOT NULL CHECK (char_length(texto) >= 10 AND char_length(texto) <= 5000),
  -- UUID gerado no client/servidor para rastrear um usuário sem expor identidade
  anonymous_user_id   UUID NOT NULL,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_place_id
  ON public.reviews (place_id);

CREATE INDEX IF NOT EXISTS idx_reviews_created_at
  ON public.reviews (created_at DESC);

COMMENT ON TABLE public.reviews IS
  'Avaliações de inquilinos. anonymous_user_id permite 1 review por imóvel sem login.';

-- -----------------------------------------------------------------------------
-- Trigger: atualiza updated_at em properties
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_properties_updated_at
  BEFORE UPDATE ON public.properties
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Row Level Security (RLS)
-- -----------------------------------------------------------------------------
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Leitura pública (SEO + páginas ISR)
CREATE POLICY "properties_select_public"
  ON public.properties FOR SELECT
  USING (true);

CREATE POLICY "reviews_select_public"
  ON public.reviews FOR SELECT
  USING (true);

-- Escrita via service role / Server Actions autenticadas no backend
-- Ajuste conforme evoluir o auth (Supabase Auth, rate limiting, etc.)
CREATE POLICY "properties_insert_authenticated"
  ON public.properties FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.role() = 'service_role');

CREATE POLICY "reviews_insert_authenticated"
  ON public.reviews FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.role() = 'service_role');

-- -----------------------------------------------------------------------------
-- View auxiliar: médias por imóvel (útil para listagens e SEO)
-- -----------------------------------------------------------------------------
CREATE OR REPLACE VIEW public.property_ratings_summary AS
SELECT
  p.place_id,
  p.name,
  p.formatted_address,
  COUNT(r.id)                                           AS total_reviews,
  ROUND(AVG(r.infraestrutura)::numeric, 2)              AS avg_infraestrutura,
  ROUND(AVG(r.isolamento_acustico)::numeric, 2)         AS avg_isolamento_acustico,
  ROUND(AVG(r.luz_solar)::numeric, 2)                   AS avg_luz_solar,
  ROUND(
    (AVG(r.infraestrutura) + AVG(r.isolamento_acustico) + AVG(r.luz_solar)) / 3,
    2
  )                                                     AS avg_geral
FROM public.properties p
LEFT JOIN public.reviews r ON r.place_id = p.place_id
GROUP BY p.place_id, p.name, p.formatted_address;
