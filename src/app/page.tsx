import Link from "next/link"
import { redirect } from "next/navigation"
import { Logo } from "@/components/logo"
import { buttonVariants } from "@/components/ui/button"
import { getSession } from "@/lib/session"

export default async function HomePage() {
  const session = await getSession()
  if (session) {
    redirect("/dashboard")
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <Logo />
      <h1 className="max-w-xl text-4xl font-semibold tracking-tight">
        Controle financeiro pessoal
      </h1>
      <p className="max-w-md text-muted-foreground">
        Receitas, despesas, categorias e saldo em um só lugar.
      </p>
      <div className="flex gap-3">
        <Link href="/login" className={buttonVariants({ size: "lg" })}>
          Entrar
        </Link>
        <Link
          href="/register"
          className={buttonVariants({ size: "lg", variant: "outline" })}
        >
          Criar conta
        </Link>
      </div>
      <nav aria-label="Documentos legais" className="flex flex-wrap justify-center gap-4 text-sm">
        <Link href="/terms" className="text-muted-foreground underline underline-offset-4">
          Termos de Uso
        </Link>
        <Link href="/privacy" className="text-muted-foreground underline underline-offset-4">
          Política de Privacidade
        </Link>
      </nav>
    </main>
  )
}
