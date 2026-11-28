"use client"

import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect } from "@/components/ui/native-select"

// Client Component: envia o formulário (método GET) assim que um filtro muda.
// Os filtros ficam na URL (?from=...&to=...&category=...&type=...).
export function TransactionFilters({
  categories,
  values,
}: {
  categories: { id: string; name: string }[]
  values: { from: string; to: string; category: string; type: string }
}) {
  return (
    <form
      method="get"
      action="/transactions"
      onChange={(event) => event.currentTarget.requestSubmit()}
      className="grid gap-4 rounded-3xl bg-card p-4 shadow-md ring-1 ring-foreground/5 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
    >
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="filter-from">De</Label>
        <Input id="filter-from" name="from" type="date" defaultValue={values.from} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="filter-to">Até</Label>
        <Input id="filter-to" name="to" type="date" defaultValue={values.to} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="filter-category">Categoria</Label>
        <NativeSelect id="filter-category" name="category" defaultValue={values.category}>
          <option value="">Todas</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </NativeSelect>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="filter-type">Tipo</Label>
        <NativeSelect id="filter-type" name="type" defaultValue={values.type}>
          <option value="">Todos</option>
          <option value="INCOME">Receitas</option>
          <option value="EXPENSE">Despesas</option>
        </NativeSelect>
      </div>
      <Link href="/transactions" className={buttonVariants({ variant: "outline" })}>
        Limpar filtros
      </Link>
    </form>
  )
}
