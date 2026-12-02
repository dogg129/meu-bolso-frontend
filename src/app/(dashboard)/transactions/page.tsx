import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"

export default function TransactionsPage() {
  return <><header className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-muted-foreground">Meu Bolso</p><h1 className="text-2xl font-semibold tracking-tight">Movimentações</h1></div><Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>Voltar ao painel</Link></header><Card><CardHeader><CardTitle>Receitas e despesas</CardTitle></CardHeader><CardContent><div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">A estrutura da listagem está prevista para esta tela. A consulta e o cadastro dos dados serão integrados ao PostgreSQL na próxima etapa.</div></CardContent></Card></>
}
