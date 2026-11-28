import { redirect } from "next/navigation"
import { AuthShell } from "@/components/auth-shell"
import { getSession } from "@/lib/session"

// Quem já está logado não precisa ver login/cadastro.
export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()
  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <AuthShell>{children}</AuthShell>
    </div>
  )
}
