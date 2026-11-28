import { cache } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"

// Lê a sessão a partir do cookie da requisição (no servidor).
// cache() evita consultar o banco várias vezes na mesma requisição.
export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() })
})

// Usada em TODA página privada e em TODA Server Action:
// sem sessão válida (nunca logou ou a sessão expirou), manda para o login. Com sessão, devolve o usuário.
// O userId vem sempre daqui — nunca do formulário ou da URL.
export async function requireUser() {
  const session = await getSession()
  if (!session) {
    redirect("/login?auth=required")
  }
  return session.user
}
