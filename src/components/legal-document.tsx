import Link from "next/link"
import { Logo } from "@/components/logo"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function LegalDocument({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" aria-label="Página inicial do Meu Bolso">
            <Logo />
          </Link>
          <nav aria-label="Documentos legais" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link href="/terms" className="text-primary underline underline-offset-4">
              Termos de Uso
            </Link>
            <Link href="/privacy" className="text-primary underline underline-offset-4">
              Política de Privacidade
            </Link>
          </nav>
        </header>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{title}</CardTitle>
            <CardDescription>Última atualização: 28 de novembro de 2026</CardDescription>
          </CardHeader>
          <CardContent>
            <article className="space-y-8 text-sm leading-7 text-muted-foreground [&_h2]:mb-2 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_ol]:space-y-2 [&_p+p]:mt-3 [&_ul]:space-y-2">
              {children}
            </article>
          </CardContent>
        </Card>

        <footer className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <Link href="/register" className={buttonVariants({ variant: "outline" })}>
            Criar conta
          </Link>
          <Link href="/" className="underline underline-offset-4">
            Página inicial
          </Link>
        </footer>
      </div>
    </main>
  )
}
