import Link from "next/link"
import { createTransaction } from "@/actions/transactions"
import { Header } from "@/components/header"
import { TransactionForm } from "@/components/transaction-form"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { todayInput } from "@/lib/format"
import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/session"

export default async function NewTransactionPage() {
  const user = await requireUser()

  // Só as categorias do usuário logado aparecem na lista.
  const categories = await prisma.category.findMany({
    where: { userId: user.id },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  })

  return (
    <>
      <Header
        eyebrow="Movimentações"
        title="Nova movimentação"
      />
      <Card>
        <CardContent>
          {categories.length === 0 ? (
            <div className="flex flex-col items-start gap-3 text-sm">
              <p>Cadastre uma categoria para continuar.</p>
              <Link href="/categories" className={buttonVariants()}>
                Adicionar categoria
              </Link>
            </div>
          ) : (
            <TransactionForm
              action={createTransaction}
              categories={categories}
              submitLabel="Salvar"
              initial={{
                description: "",
                type: "EXPENSE",
                amount: "",
                date: todayInput(),
                categoryId: "",
              }}
            />
          )}
        </CardContent>
      </Card>
    </>
  )
}
