"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import * as z from "zod"
import { errorCode, logError } from "@/lib/log"
import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/session"
import { fieldErrorsFrom, type FormState } from "@/lib/validation"

const SAVE_ERROR = "Não foi possível salvar a categoria. Verifique o nome e tente novamente."
const DUPLICATE = "Já existe uma categoria com esse nome."

const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe pelo menos 2 caracteres.")
    .max(40, "Use até 40 caracteres."),
})

// Confere se o usuário já tem outra categoria com esse nome (sem diferenciar maiúsculas).
async function nameAlreadyUsed(userId: string, name: string, ignoreId?: string) {
  const found = await prisma.category.findFirst({
    where: {
      userId,
      name: { equals: name, mode: "insensitive" },
      ...(ignoreId ? { NOT: { id: ignoreId } } : {}),
    },
    select: { id: true },
  })
  return found !== null
}

export async function createCategory(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser()
  const typed = String(formData.get("name") ?? "")

  const parsed = categorySchema.safeParse({ name: typed })
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error), values: { name: typed } }
  }

  const { name } = parsed.data
  try {
    if (await nameAlreadyUsed(user.id, name)) {
      return { fieldErrors: { name: DUPLICATE }, values: { name } }
    }
    await prisma.category.create({ data: { name, userId: user.id } })
  } catch (error) {
    // P2002 = violação do UNIQUE (userId, name): duas requisições ao mesmo tempo.
    if (errorCode(error) === "P2002") {
      return { fieldErrors: { name: DUPLICATE }, values: { name } }
    }
    logError("createCategory", error)
    return { error: SAVE_ERROR, values: { name } }
  }

  revalidatePath("/categories")
  redirect("/categories?msg=created")
}

export async function updateCategory(
  id: string,
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser()
  const typed = String(formData.get("name") ?? "")

  const parsed = categorySchema.safeParse({ name: typed })
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error), values: { name: typed } }
  }

  const { name } = parsed.data
  try {
    if (await nameAlreadyUsed(user.id, name, id)) {
      return { fieldErrors: { name: DUPLICATE }, values: { name } }
    }

    // where com id E userId: se a categoria for de outro usuário, nada é alterado.
    const result = await prisma.category.updateMany({
      where: { id, userId: user.id },
      data: { name },
    })
    if (result.count === 0) {
      return { error: "Categoria não encontrada.", values: { name } }
    }
  } catch (error) {
    if (errorCode(error) === "P2002") {
      return { fieldErrors: { name: DUPLICATE }, values: { name } }
    }
    logError("updateCategory", error)
    return { error: SAVE_ERROR, values: { name } }
  }

  revalidatePath("/categories")
  revalidatePath("/transactions")
  revalidatePath("/dashboard")
  redirect("/categories?msg=updated")
}

export async function deleteCategory(id: string) {
  const user = await requireUser()

  let outcome: "deleted" | "in-use" | "not-found" | "failed"
  try {
    // Regra de negócio: categoria com transações não pode ser excluída.
    // (O banco também protege: a FK de transaction usa ON DELETE NO ACTION.)
    const inUse = await prisma.transaction.count({
      where: { categoryId: id, userId: user.id },
    })
    if (inUse > 0) {
      outcome = "in-use"
    } else {
      const result = await prisma.category.deleteMany({
        where: { id, userId: user.id },
      })
      outcome = result.count === 0 ? "not-found" : "deleted"
    }
  } catch (error) {
    // P2003 = violação de chave estrangeira (a categoria passou a ter transações).
    if (errorCode(error) === "P2003") {
      outcome = "in-use"
    } else {
      logError("deleteCategory", error)
      outcome = "failed"
    }
  }

  revalidatePath("/categories")
  redirect(
    outcome === "deleted"
      ? "/categories?msg=deleted"
      : `/categories?error=${outcome}`
  )
}
