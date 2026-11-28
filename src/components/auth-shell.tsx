import Link from "next/link"
import { ChartIcon, ShieldIcon, TargetIcon } from "@/components/icons"
import { Logo } from "@/components/logo"

const highlights = [
  { icon: ChartIcon, text: "Receitas e despesas" },
  { icon: TargetIcon, text: "Resumo mensal" },
  { icon: ShieldIcon, text: "Acesso protegido" },
]

// Estrutura visual das telas de login e cadastro (formulário + painel lateral).
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid w-full max-w-5xl items-center gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <Logo />
        {children}
        <nav aria-label="Documentos legais" className="flex justify-center gap-4 text-sm">
          <Link href="/terms" className="text-muted-foreground underline underline-offset-4">
            Termos de Uso
          </Link>
          <Link href="/privacy" className="text-muted-foreground underline underline-offset-4">
            Política de Privacidade
          </Link>
        </nav>
      </div>
      <div className="hidden rounded-3xl bg-accent p-10 lg:block">
        <p className="text-sm font-semibold tracking-wider text-primary uppercase">
          Meu Bolso
        </p>
        <h2 className="mt-3 text-3xl leading-tight font-semibold tracking-tight">
          Controle financeiro pessoal
        </h2>
        <p className="mt-3 text-muted-foreground">
          Receitas, despesas, categorias e saldo em um só lugar.
        </p>
        <ul className="mt-8 flex flex-col gap-4">
          {highlights.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-card text-primary">
                <Icon />
              </span>
              <span className="text-sm font-medium">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
