"use client"

import { Label } from "@/components/ui/label"
import { NativeSelect } from "@/components/ui/native-select"

// Client Component: envia o formulário (GET) ao escolher outro mês -> /dashboard?month=2026-11
export function MonthSelect({
  value,
  options,
}: {
  value: string
  options: { key: string; label: string }[]
}) {
  return (
    <form
      method="get"
      action="/dashboard"
      onChange={(event) => event.currentTarget.requestSubmit()}
      className="flex items-center gap-2"
    >
      <Label htmlFor="month">Mês</Label>
      <NativeSelect id="month" name="month" defaultValue={value} className="w-auto">
        {options.map((option) => (
          <option key={option.key} value={option.key}>
            {option.label}
          </option>
        ))}
      </NativeSelect>
    </form>
  )
}
