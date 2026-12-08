"use client"

import { useActionState } from "react"
import Link from "next/link"
import { SubmitButton } from "@/components/submit-button"
import { buttonVariants } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import type { FormState } from "@/lib/validation"

// Client Component: formulário de criar/editar categoria.
export function CategoryForm({
  action,
  initialName = "",
  editing = false,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>
  initialName?: string
  editing?: boolean
}) {
  const [state, formAction] = useActionState(action, {} as FormState)
  const nameError = state.fieldErrors?.name
  const name = state.values?.name ?? initialName

  return (
    <form action={formAction} className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <Field data-invalid={Boolean(nameError)} className="sm:max-w-sm">
        <FieldLabel htmlFor="category-name">Nome</FieldLabel>
        <Input
          id="category-name"
          name="name"
          defaultValue={name}
          aria-invalid={Boolean(nameError)}
        />
        {nameError ? <FieldError errors={[{ message: nameError }]} /> : null}
        {state.error ? (
          <p role="alert" className="text-sm text-destructive">
            {state.error}
          </p>
        ) : null}
      </Field>
      <div className="flex gap-2 sm:pt-8">
        <SubmitButton>{editing ? "Salvar" : "Adicionar categoria"}</SubmitButton>
        {editing ? (
          <Link href="/categories" className={buttonVariants({ variant: "outline" })}>
            Cancelar
          </Link>
        ) : null}
      </div>
    </form>
  )
}
