import Link from "next/link"
import { createCategory, deleteCategory, updateCategory } from "@/actions/categories"
import { CategoryForm } from "@/components/category-form"
import { DeleteButton } from "@/components/delete-button"
import { Header } from "@/components/header"
import { PencilIcon } from "@/components/icons"
import { Notice } from "@/components/notice"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { categoryColor, categoryInitial } from "@/lib/category-style"
import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/session"

export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; msg?: string; error?: string }>
}) {
  const user = await requireUser()
  const params = await searchParams

  const categories = await prisma.category.findMany({
    where: { userId: user.id }, // só as categorias do usuário logado
    orderBy: { name: "asc" },
    include: { _count: { select: { transactions: true } } },
  })

  // A categoria em edição é procurada dentro da lista do próprio usuário.
  const editing = params.edit
    ? categories.find((category) => category.id === params.edit)
    : undefined

  return (
    <>
      <Header
        eyebrow="Meu Bolso"
        title="Categorias"
      />

      <Notice
        msg={params.msg}
        error={params.error ?? (params.edit && !editing ? "not-found" : undefined)}
        kind="category"
      />

      <Card>
        <CardHeader>
          <CardTitle>{editing ? "Editar categoria" : "Nova categoria"}</CardTitle>
        </CardHeader>
        <CardContent>
          <CategoryForm
            key={editing?.id ?? "new"}
            action={editing ? updateCategory.bind(null, editing.id) : createCategory}
            initialName={editing?.name ?? ""}
            editing={Boolean(editing)}
          />
        </CardContent>
      </Card>

      <Card className="gap-0 py-0">
        <div className="flex items-center justify-between px-4 py-4 sm:px-6">
          <h2 className="text-base font-medium">Categorias cadastradas</h2>
          <span className="text-sm text-muted-foreground">
            {categories.length} {categories.length === 1 ? "categoria" : "categorias"}
          </span>
        </div>
        {categories.length === 0 ? (
          <p className="border-t px-6 py-10 text-center text-sm text-muted-foreground">
            Nenhuma categoria cadastrada.
          </p>
        ) : (
          <ul className="divide-y border-t">
            {categories.map((category) => (
              <li key={category.id} className="flex items-center gap-3 px-4 py-3 sm:px-6">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold text-white"
                  style={{ backgroundColor: categoryColor(category.name) }}
                >
                  {categoryInitial(category.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{category.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {category._count.transactions}{" "}
                    {category._count.transactions === 1 ? "movimentação" : "movimentações"}
                  </p>
                </div>
                <Link
                  href={`/categories?edit=${category.id}`}
                  aria-label={`Editar ${category.name}`}
                  title="Editar"
                  className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
                >
                  <PencilIcon />
                </Link>
                <form action={deleteCategory.bind(null, category.id)}>
                  <DeleteButton
                    iconOnly
                    label={`Excluir ${category.name}`}
                    message={`Excluir a categoria "${category.name}"? Categorias com movimentações não podem ser excluídas.`}
                  />
                </form>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}
