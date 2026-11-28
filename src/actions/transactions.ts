"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import * as z from "zod"
import { isValidDateInput, parseDateInput, parseMoney } from "@/lib/format"
import { logError } from "@/lib/log"
import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/session"
import { fieldErrorsFrom, type FormState } from "@/lib/validation"

const SAVE_ERROR = "Não foi possível salvar a movimentação. Verifique os dados e tente novamente."

// Validação feita NO SERVIDOR (o navegador pode ser burlado).
const transactionSchema = z.object({
  description: z
    .string()
    .trim()
    .min(2, "Informe uma descrição com pelo menos 2 caracteres.")
    .max(120, "Use até 120 caracteres."),
  type: z.enum(["INCOME", "EXPENSE"], { error: "Selecione receita ou despesa." }),
  amount: z
    .string()
    .refine(
      (value) => parseMoney(value) !== null,
      "Informe um valor válido maior que zero."
    ),
  date: z
    .string()
    .refine(isValidDateInput, "Informe uma data válida."),
  categoryId: z.string().min(1, "Selecione uma categoria."),
})

function readForm(formData: FormData) {
  return {
    description: String(formData.get("description") ?? ""),
    type: String(formData.get("type") ?? ""),
    amount: String(formData.get("amount") ?? ""),
    date: String(formData.get("date") ?? ""),
    categoryId: String(formData.get("categoryId") ?? ""),
  }
}

// Valida o formulário e confere que a categoria é do usuário logado.
async function validate(userId: string, formData: FormData) {
  const parsed = transactionSchema.safeParse(readForm(formData))
  if (!parsed.success) {
    const errors: FormState = {
      fieldErrors: fieldErrorsFrom(parsed.error),
      values: readForm(formData),
    }
    return { data: null, errors }
  }

  const category = await prisma.category.findFirst({
    where: { id: parsed.data.categoryId, userId },
    select: { id: true },
  })
  if (!category) {
    const errors: FormState = {
      fieldErrors: { categoryId: "Categoria inválida." },
      values: readForm(formData),
    }
    return { data: null, errors }
  }

  return {
    errors: null,
    data: {
      description: parsed.data.description,
      type: parsed.data.type,
      amount: parseMoney(parsed.data.amount) as string,
      date: parseDateInput(parsed.data.date),
      categoryId: parsed.data.categoryId,
    },
  }
}

export async function createTransaction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser()

  try {
    const result = await validate(user.id, formData)
    if (!result.data) return result.errors

    // userId vem da sessão, nunca do formulário.
    await prisma.transaction.create({
      data: { ...result.data, userId: user.id },
    })
  } catch (error) {
    logError("createTransaction", error)
    return { error: SAVE_ERROR, values: readForm(formData) }
  }

  // redirect() funciona lançando um erro especial: fica FORA do try/catch.
  revalidatePath("/transactions")
  revalidatePath("/dashboard")
  redirect("/transactions?msg=created")
}

export async function updateTransaction(
  id: string,
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser()

  try {
    const result = await validate(user.id, formData)
    if (!result.data) return result.errors

    // where com id E userId: transação de outro usuário nunca é alterada.
    const updated = await prisma.transaction.updateMany({
      where: { id, userId: user.id },
      data: result.data,
    })
    if (updated.count === 0) {
      return { error: "Movimentação não encontrada.", values: readForm(formData) }
    }
  } catch (error) {
    logError("updateTransaction", error)
    return { error: SAVE_ERROR, values: readForm(formData) }
  }

  revalidatePath("/transactions")
  revalidatePath("/dashboard")
  redirect("/transactions?msg=updated")
}

export async function deleteTransaction(id: string) {
  const user = await requireUser()

  try {
    await prisma.transaction.deleteMany({
      where: { id, userId: user.id },
    })
  } catch (error) {
    logError("deleteTransaction", error)
    redirect("/transactions?error=failed")
  }

  revalidatePath("/transactions")
  revalidatePath("/dashboard")
  redirect("/transactions?msg=deleted")
}
