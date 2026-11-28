"use client"

import { useActionState } from "react"
import Link from "next/link"
import { ArrowDownLeftIcon, ArrowUpRightIcon } from "@/components/icons"
import { SubmitButton } from "@/components/submit-button"
import { buttonVariants } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect } from "@/components/ui/native-select"
import type { FormState } from "@/lib/validation"

type TransactionValues = {
  description: string
  type: string
  amount: string
  date: string
  categoryId: string
}

type Props = {
  // Server Action (criar ou editar). Já vem pronta da página.
  action: (prev: FormState, formData: FormData) => Promise<FormState>
  categories: { id: string; name: string }[]
  initial: TransactionValues
  submitLabel: string
}

// Client Component: usa useActionState para mostrar erros devolvidos pelo servidor.
export function TransactionForm({
  action,
  categories,
  initial,
  submitLabel,
}: Props) {
  const [state, formAction] = useActionState(action, {} as FormState)
  const errors = state.fieldErrors ?? {}
  const values = { ...initial, ...state.values }

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {state.error ? (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.error}
        </p>
      ) : null}

      <FieldGroup>
        <fieldset className="flex flex-col gap-2" aria-invalid={Boolean(errors.type)}>
          <legend className="mb-2 text-sm font-medium">Tipo</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-2xl border p-4 has-[:checked]:border-primary has-[:checked]:bg-accent has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50">
              <input
                type="radio"
                name="type"
                value="INCOME"
                required
                defaultChecked={values.type === "INCOME"}
                className="accent-primary"
              />
              <ArrowDownLeftIcon className="text-emerald-700" />
              <span className="text-sm font-medium">Receita</span>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-2xl border p-4 has-[:checked]:border-primary has-[:checked]:bg-accent has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50">
              <input
                type="radio"
                name="type"
                value="EXPENSE"
                required
                defaultChecked={values.type === "EXPENSE"}
                className="accent-primary"
              />
              <ArrowUpRightIcon className="text-red-600" />
              <span className="text-sm font-medium">Despesa</span>
            </label>
          </div>
          {errors.type ? <FieldError errors={[{ message: errors.type }]} /> : null}
        </fieldset>

        <Field data-invalid={Boolean(errors.description)}>
          <FieldLabel htmlFor="description">Descrição</FieldLabel>
          <Input
            id="description"
            name="description"
            defaultValue={values.description}
            aria-invalid={Boolean(errors.description)}
          />
          {errors.description ? (
            <FieldError errors={[{ message: errors.description }]} />
          ) : null}
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.amount)}>
            <FieldLabel htmlFor="amount">Valor</FieldLabel>
            <Input
              id="amount"
              name="amount"
              inputMode="decimal"
              defaultValue={values.amount}
              placeholder="Informe o valor"
              aria-invalid={Boolean(errors.amount)}
            />
            {errors.amount ? (
              <FieldError errors={[{ message: errors.amount }]} />
            ) : null}
          </Field>

          <Field data-invalid={Boolean(errors.categoryId)}>
            <FieldLabel htmlFor="categoryId">Categoria</FieldLabel>
            <NativeSelect
              id="categoryId"
              name="categoryId"
              defaultValue={values.categoryId}
              aria-invalid={Boolean(errors.categoryId)}
            >
              <option value="">Selecione</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </NativeSelect>
            {errors.categoryId ? (
              <FieldError errors={[{ message: errors.categoryId }]} />
            ) : null}
          </Field>
        </div>

        <Field data-invalid={Boolean(errors.date)} className="sm:max-w-xs">
          <FieldLabel htmlFor="date">Data</FieldLabel>
          <Input
            id="date"
            name="date"
            type="date"
            defaultValue={values.date}
            aria-invalid={Boolean(errors.date)}
          />
          {errors.date ? <FieldError errors={[{ message: errors.date }]} /> : null}
        </Field>
      </FieldGroup>

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton>{submitLabel}</SubmitButton>
        <Link
          href="/transactions"
          className={buttonVariants({ variant: "outline" })}
        >
          Cancelar
        </Link>
      </div>
    </form>
  )
}
