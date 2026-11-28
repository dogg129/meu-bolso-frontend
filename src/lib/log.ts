// Registra erros SOMENTE no servidor (terminal). Nada disto vai para o navegador:
// o usuário recebe apenas mensagens genéricas.
export function logError(context: string, error: unknown) {
  console.error(`[meu-bolso] ${context}`, error)
}

// Erros do Prisma têm um "code" (ex.: P2002 = violação de unicidade).
export function errorCode(error: unknown) {
  if (typeof error === "object" && error !== null && "code" in error) {
    return String((error as { code: unknown }).code)
  }
  return undefined
}
