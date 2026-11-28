import Link from "next/link"
import { ArrowDownLeftIcon, ArrowUpRightIcon, PlusIcon, WalletIcon } from "@/components/icons"
import { ExpenseChart } from "@/components/expense-chart"
import { Header } from "@/components/header"
import { IncomeExpenseChart, type MonthPoint } from "@/components/income-expense-chart"
import { MonthSelect } from "@/components/month-select"
import { SummaryCard } from "@/components/summary-card"
import { TransactionList } from "@/components/transaction-list"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { categoryColor } from "@/lib/category-style"
import { buildMonthlySeries, fromCents, summarize, toCents } from "@/lib/finance"
import {
  currentMonthKey,
  formatMoney,
  isValidMonthKey,
  lastMonths,
  monthBounds,
  monthLabel,
  monthOptions,
  monthShortLabel,
} from "@/lib/format"
import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/session"

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>
}) {
  const user = await requireUser()
  const userId = user.id

  // Mês selecionado (?month=2026-11). Inválido ou ausente = mês atual (Brasília).
  const { month: monthParam } = await searchParams
  const month = monthParam && isValidMonthKey(monthParam) ? monthParam : currentMonthKey()
  const { start, end } = monthBounds(month)
  const seriesKeys = lastMonths(6, month)
  const seriesStart = monthBounds(seriesKeys[0]).start
  const inMonth = { userId, date: { gte: start, lte: end } }

  // Todas as consultas filtram por userId (dados reais do PostgreSQL).
  const [totalsAll, totalsMonth, expensesByCategory, categories, recent, seriesRows] =
    await Promise.all([
      // Totais gerais (todo o período)
      prisma.transaction.groupBy({
        by: ["type"],
        where: { userId },
        _sum: { amount: true },
      }),
      // Totais do mês selecionado
      prisma.transaction.groupBy({
        by: ["type"],
        where: inMonth,
        _sum: { amount: true },
      }),
      // Despesas do mês por categoria
      prisma.transaction.groupBy({
        by: ["categoryId"],
        where: { ...inMonth, type: "EXPENSE" },
        _sum: { amount: true },
      }),
      prisma.category.findMany({
        where: { userId },
        select: { id: true, name: true },
      }),
      prisma.transaction.findMany({
        where: { userId },
        orderBy: [{ date: "desc" }, { createdAt: "desc" }],
        take: 5,
        include: { category: { select: { name: true } } },
      }),
      // Últimos 6 meses (até o mês selecionado) para o gráfico de barras
      prisma.transaction.findMany({
        where: { userId, date: { gte: seriesStart, lte: end } },
        select: { type: true, amount: true, date: true },
      }),
    ])

  // Somas em centavos (inteiros) -> sem erro de ponto flutuante. Saldo = receitas - despesas.
  const centsOf = (rows: typeof totalsAll, type: "INCOME" | "EXPENSE") =>
    toCents(rows.find((row) => row.type === type)?._sum.amount)
  const all = summarize(centsOf(totalsAll, "INCOME"), centsOf(totalsAll, "EXPENSE"))
  const monthly = summarize(centsOf(totalsMonth, "INCOME"), centsOf(totalsMonth, "EXPENSE"))

  // Despesas do mês por categoria (maior primeiro)
  const slices = expensesByCategory
    .map((row) => {
      const name = categories.find((c) => c.id === row.categoryId)?.name ?? "Sem categoria"
      return { name, value: fromCents(toCents(row._sum.amount)), color: categoryColor(name) }
    })
    .sort((a, b) => b.value - a.value)

  // Receitas e despesas por mês
  const monthPoints: MonthPoint[] = buildMonthlySeries(seriesRows, seriesKeys).map((m) => ({
    label: `${monthShortLabel(m.key)}/${m.key.slice(2, 4)}`,
    income: fromCents(m.incomeCents),
    expense: fromCents(m.expenseCents),
  }))

  const recentRows = recent.map((item) => ({
    id: item.id,
    description: item.description,
    type: item.type,
    amount: Number(item.amount),
    date: item.date,
    category: item.category,
  }))

  const label = monthLabel(month)

  return (
    <>
      <Header
        eyebrow="Meu Bolso"
        title="Visão geral"
        action={
          <Link href="/transactions/new" className={buttonVariants({ size: "lg" })}>
            <PlusIcon /> Nova movimentação
          </Link>
        }
      />

      <section aria-labelledby="geral" className="flex flex-col gap-3">
        <h2 id="geral" className="text-sm font-medium text-muted-foreground">
          Período total
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <SummaryCard
            highlight
            title="Saldo"
            value={formatMoney(all.balance)}
            icon={<WalletIcon />}
          />
          <SummaryCard
            title="Receitas"
            value={formatMoney(all.income)}
            icon={<ArrowDownLeftIcon />}
          />
          <SummaryCard
            title="Despesas"
            value={formatMoney(all.expense)}
            icon={<ArrowUpRightIcon />}
          />
        </div>
      </section>

      <section aria-labelledby="mensal" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="mensal" className="text-sm font-medium text-muted-foreground">
            <span>{label}</span>
          </h2>
          <MonthSelect value={month} options={monthOptions(month)} />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <SummaryCard
            title="Saldo do mês"
            value={formatMoney(monthly.balance)}
            icon={<WalletIcon />}
          />
          <SummaryCard
            title="Receitas do mês"
            value={formatMoney(monthly.income)}
            icon={<ArrowDownLeftIcon />}
          />
          <SummaryCard
            title="Despesas do mês"
            value={formatMoney(monthly.expense)}
            icon={<ArrowUpRightIcon />}
          />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Receitas e despesas</CardTitle>
            <p className="text-xs text-muted-foreground">Últimos 6 meses</p>
          </CardHeader>
          <CardContent>
            <IncomeExpenseChart months={monthPoints} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Despesas por categoria</CardTitle>
            <p className="text-xs text-muted-foreground">{label}</p>
          </CardHeader>
          <CardContent>
            <ExpenseChart slices={slices} />
          </CardContent>
        </Card>
      </section>

      <Card className="gap-0 py-0">
        <div className="flex items-center justify-between px-4 py-4 sm:px-6">
          <h2 className="text-base font-medium">Movimentações recentes</h2>
          <Link href="/transactions" className="text-sm font-medium text-primary hover:underline">
            Ver todas
          </Link>
        </div>
        {recentRows.length === 0 ? (
          <p className="border-t px-6 py-10 text-center text-sm text-muted-foreground">
            Nenhuma movimentação cadastrada.
          </p>
        ) : (
          <div className="border-t">
            <TransactionList transactions={recentRows} showActions={false} />
          </div>
        )}
      </Card>
    </>
  )
}
