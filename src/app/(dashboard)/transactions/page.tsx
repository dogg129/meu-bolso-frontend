import Link from "next/link"
import { Header } from "@/components/header"
import { PlusIcon } from "@/components/icons"
import { Notice } from "@/components/notice"
import { TransactionFilters } from "@/components/transaction-filters"
import { TransactionList } from "@/components/transaction-list"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { isValidDateInput, parseDateInput } from "@/lib/format"
import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/session"

type SearchParams = Promise<{
  from?: string
  to?: string
  category?: string
  type?: string
  msg?: string
  error?: string
}>

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const user = await requireUser()
  const params = await searchParams

  // Lê os filtros da URL e ignora valores inválidos.
  const from = params.from && isValidDateInput(params.from) ? params.from : ""
  const to = params.to && isValidDateInput(params.to) ? params.to : ""
  const category = params.category ?? ""
  const type =
    params.type === "INCOME" || params.type === "EXPENSE" ? params.type : ""

  const [categories, transactions] = await Promise.all([
    prisma.category.findMany({
      where: { userId: user.id },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.transaction.findMany({
      where: {
        userId: user.id, // sempre restringe ao usuário logado
        ...(category ? { categoryId: category } : {}),
        ...(type ? { type } : {}),
        ...(from || to
          ? {
              date: {
                ...(from ? { gte: parseDateInput(from) } : {}),
                ...(to ? { lte: parseDateInput(to) } : {}),
              },
            }
          : {}),
      },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
      include: { category: { select: { name: true } } },
    }),
  ])

  const rows = transactions.map((item) => ({
    id: item.id,
    description: item.description,
    type: item.type,
    amount: Number(item.amount),
    date: item.date,
    category: item.category,
  }))

  const hasFilters = Boolean(from || to || category || type)

  return (
    <>
      <Header
        eyebrow="Meu Bolso"
        title="Movimentações"
        action={
          <Link href="/transactions/new" className={buttonVariants({ size: "lg" })}>
            <PlusIcon /> Nova movimentação
          </Link>
        }
      />

      <Notice msg={params.msg} error={params.error} kind="transaction" />

      {/* key: ao mudar/limpar os filtros o formulário é recriado e os campos acompanham a URL (F1) */}
      <TransactionFilters
        key={`${from}|${to}|${category}|${type}`}
        categories={categories}
        values={{ from, to, category, type }}
      />

      <Card className="gap-0 py-0">
        <div className="flex items-center justify-between px-4 py-4 sm:px-6">
          <h2 className="text-base font-medium">Movimentações</h2>
          <span className="text-sm text-muted-foreground">
            {rows.length} {rows.length === 1 ? "movimentação" : "movimentações"}
          </span>
        </div>
        {rows.length === 0 ? (
          <p className="border-t px-6 py-10 text-center text-sm text-muted-foreground">
            {hasFilters
              ? "Nenhuma movimentação encontrada."
              : "Nenhuma movimentação cadastrada."}
          </p>
        ) : (
          <div className="border-t">
            <TransactionList transactions={rows} />
          </div>
        )}
      </Card>
    </>
  )
}
