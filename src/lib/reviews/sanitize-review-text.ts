/**
 * SANITIZAÇÃO DE TEXTO (Marco Civil / LGPD)
 * -----------------------------------------
 * Antes de persistir `texto` no Supabase, expanda esta função para:
 *
 * 1. Remover CPF/CNPJ (regex + validação de dígitos verificadores)
 * 2. Remover telefones, e-mails e URLs que permitam identificar ou atacar pessoas
 * 3. Bloquear nomes de síndicos, porteiros, vizinhos (blocklist ou NLP)
 * 4. Normalizar Unicode e remover HTML/scripts (XSS)
 * 5. Rejeitar conteúdo ofensivo (moderação assíncrona opcional)
 */
export async function sanitizeReviewText(rawText: string): Promise<string> {
  // MVP: apenas trim. Substituir pelo pipeline completo antes de produção.
  return rawText.trim();
}
