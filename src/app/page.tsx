import Link from "next/link"
import { Logo } from "@/components/logo"
import { buttonVariants } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <Logo />
      <h1 className="max-w-xl text-4xl font-semibold tracking-tight">Controle financeiro pessoal</h1>
      <p className="max-w-md text-muted-foreground">Uma forma simples de visualizar receitas, despesas e categorias em um só lugar.</p>
      <div className="flex gap-3">
        <Link href="/login" className={buttonVariants({ size: "lg" })}>Entrar</Link>
        <Link href="/register" className={buttonVariants({ size: "lg", variant: "outline" })}>Criar conta</Link>
      </div>
    </main>
  )
}
