"use client"

import { useState } from "react"
import { formatMoney } from "@/lib/format"

export type ExpenseSlice = { name: string; value: number; color: string }

// Client Component: gráfico de rosca (SVG) com destaque ao passar o mouse.
// Cada fatia é um círculo com stroke-dasharray: "tamanho do arco, resto".
export function ExpenseChart({ slices }: { slices: ExpenseSlice[] }) {
  const [active, setActive] = useState<number | null>(null)

  const total = slices.reduce((sum, slice) => sum + slice.value, 0)
  if (total === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Nenhuma despesa neste período.
      </p>
    )
  }

  const radius = 40
  const circumference = 2 * Math.PI * radius
  const arcs = slices.map((slice, index) => {
    const length = (slice.value / total) * circumference
    const offset = slices
      .slice(0, index)
      .reduce((sum, previous) => sum + (previous.value / total) * circumference, 0)
    const arc = { length, offset }
    return arc
  })

  const current = active === null ? null : slices[active]

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative size-44 shrink-0">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" role="img" aria-label="Despesas por categoria">
          {slices.map((slice, index) => (
            <circle
              key={slice.name}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={slice.color}
              strokeWidth={active === index ? 16 : 13}
              strokeDasharray={`${arcs[index].length} ${circumference - arcs[index].length}`}
              strokeDashoffset={-arcs[index].offset}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-sm font-semibold">
            {formatMoney(current ? current.value : total)}
          </span>
          <span className="text-xs text-muted-foreground">
            {current ? current.name : "Despesas"}
          </span>
        </div>
      </div>

      <ul className="w-full flex-1 space-y-2">
        {slices.map((slice, index) => (
          <li
            key={slice.name}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: slice.color }} />
              <span className="truncate">{slice.name}</span>
            </span>
            <span className="font-medium whitespace-nowrap">{formatMoney(slice.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
