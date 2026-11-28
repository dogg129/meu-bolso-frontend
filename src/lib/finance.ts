// Cálculos financeiros em CENTAVOS (números inteiros): somar inteiros é exato,
// ao contrário de somar decimais em ponto flutuante (0,1 + 0,2 ≠ 0,3).

// Valor vindo do Prisma (Decimal ou número) -> centavos inteiros
export function toCents(value: { toString(): string } | number | null | undefined) {
  if (value === null || value === undefined) return 0
  return Math.round(Number(value.toString()) * 100)
}

// centavos -> reais, só para exibir
export function fromCents(cents: number) {
  return cents / 100
}

export type MonthlyRow = {
  type: "INCOME" | "EXPENSE"
  amount: { toString(): string } | number
  date: Date
}

// Soma receitas e despesas de cada mês ("2026-11"), em centavos.
// O mês vem da própria data (coluna DATE guardada em UTC), sem converter fuso.
export function buildMonthlySeries(rows: MonthlyRow[], monthKeys: string[]) {
  const series = monthKeys.map((key) => ({ key, incomeCents: 0, expenseCents: 0 }))
  for (const row of rows) {
    const month = series.find((m) => m.key === row.date.toISOString().slice(0, 7))
    if (!month) continue
    if (row.type === "INCOME") month.incomeCents += toCents(row.amount)
    else month.expenseCents += toCents(row.amount)
  }
  return series
}

// Resultado final dos indicadores a partir dos totais em centavos.
export function summarize(incomeCents: number, expenseCents: number) {
  return {
    income: fromCents(incomeCents),
    expense: fromCents(expenseCents),
    balance: fromCents(incomeCents - expenseCents),
  }
}
