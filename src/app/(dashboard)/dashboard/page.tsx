import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"

const cards = [
  { title: "Saldo disponível", value: "R$ 2.450,00", detail: "Visão geral do período" },
  { title: "Receitas", value: "R$ 3.200,00", detail: "Entradas registradas" },
  { title: "Despesas", value: "R$ 750,00", detail: "Saídas registradas" },
]

export default function DashboardPage() {
  return <><header className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-muted-foreground">Meu Bolso</p><h1 className="text-2xl font-semibold tracking-tight">Visão geral</h1></div><Link href="/transactions" className={buttonVariants()}>Ver movimentações</Link></header><section className="grid gap-4 sm:grid-cols-3">{cards.map(card => <Card key={card.title}><CardHeader><CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle></CardHeader><CardContent><p className="text-2xl font-semibold">{card.value}</p><p className="mt-1 text-xs text-muted-foreground">{card.detail}</p></CardContent></Card>)}</section><section className="grid gap-4 lg:grid-cols-2"><Card><CardHeader><CardTitle>Resumo financeiro</CardTitle></CardHeader><CardContent><div className="flex h-48 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">Área reservada para gráfico financeiro</div></CardContent></Card><Card><CardHeader><CardTitle>Movimentações recentes</CardTitle></CardHeader><CardContent><p className="py-12 text-center text-sm text-muted-foreground">A listagem será conectada ao banco de dados na próxima etapa.</p></CardContent></Card></section><p className="text-xs text-muted-foreground">Tela demonstrativa da etapa de estruturação. Valores ilustrativos, sem persistência.</p></>
}
