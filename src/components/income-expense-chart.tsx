import { formatMoney } from "@/lib/format"

export type MonthPoint = {
  label: string
  income: number
  expense: number
}

// Server Component: barras feitas só com CSS (altura proporcional ao maior valor).
export function IncomeExpenseChart({ months }: { months: MonthPoint[] }) {
  const max = Math.max(...months.flatMap((m) => [m.income, m.expense]), 0)
  if (max === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Nenhuma movimentação neste período.
      </p>
    )
  }

  return (
    <div>
      <div className="flex h-44 items-end gap-3">
        {months.map((month) => (
          <div key={month.label} className="flex h-full flex-1 items-end justify-center gap-1">
            <div
              className="w-full max-w-5 rounded-t bg-emerald-600"
              style={{ height: `${(month.income / max) * 100}%` }}
              title={`Receitas: ${formatMoney(month.income)}`}
            />
            <div
              className="w-full max-w-5 rounded-t bg-red-500"
              style={{ height: `${(month.expense / max) * 100}%` }}
              title={`Despesas: ${formatMoney(month.expense)}`}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-3 border-t pt-2">
        {months.map((month) => (
          <span key={month.label} className="flex-1 text-center text-xs text-muted-foreground">
            {month.label}
          </span>
        ))}
      </div>
      <div className="mt-4 flex gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-emerald-600" /> Receitas
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-red-500" /> Despesas
        </span>
      </div>
    </div>
  )
}
