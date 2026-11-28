import Link from "next/link"
import { ArrowDownLeftIcon, ArrowUpRightIcon, PencilIcon } from "@/components/icons"
import { DeleteButton } from "@/components/delete-button"
import { buttonVariants } from "@/components/ui/button"
import { deleteTransaction } from "@/actions/transactions"
import { categoryColor } from "@/lib/category-style"
import { formatDate, formatMoney } from "@/lib/format"
import { cn } from "@/lib/utils"

export type TransactionRow = {
  id: string
  description: string
  type: "INCOME" | "EXPENSE"
  amount: number
  date: Date
  category: { name: string }
}

// Server Component: só desenha a lista que a página já buscou no banco.
export function TransactionList({
  transactions,
  showActions = true,
}: {
  transactions: TransactionRow[]
  showActions?: boolean
}) {
  return (
    <ul className="divide-y">
      {transactions.map((item) => {
        const isIncome = item.type === "INCOME"
        return (
          <li key={item.id} className="flex items-center gap-3 px-4 py-3 sm:px-6">
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-lg",
                isIncome
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950"
                  : "bg-red-100 text-red-600 dark:bg-red-950"
              )}
            >
              {isIncome ? <ArrowDownLeftIcon /> : <ArrowUpRightIcon />}
            </span>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.description}</p>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: categoryColor(item.category.name) }}
                />
                {item.category.name} · {formatDate(item.date)}
              </p>
            </div>

            <div className="text-right">
              <p
                className={cn(
                  "text-sm font-semibold whitespace-nowrap",
                  isIncome ? "text-emerald-700 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                )}
              >
                {isIncome ? "+ " : "- "}
                {formatMoney(item.amount)}
              </p>
              <p className="text-xs text-muted-foreground">
                {isIncome ? "Receita" : "Despesa"}
              </p>
            </div>

            {showActions ? (
              <div className="flex items-center gap-1">
                <Link
                  href={`/transactions/${item.id}/edit`}
                  aria-label={`Editar ${item.description}`}
                  title="Editar"
                  className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
                >
                  <PencilIcon />
                </Link>
                <form action={deleteTransaction.bind(null, item.id)}>
                  <DeleteButton
                    iconOnly
                    label={`Excluir ${item.description}`}
                    message="Excluir esta movimentação? Esta ação não pode ser desfeita."
                  />
                </form>
              </div>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
