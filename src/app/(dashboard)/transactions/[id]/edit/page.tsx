import { notFound } from "next/navigation"
import { deleteTransaction, updateTransaction } from "@/actions/transactions"
import { DeleteButton } from "@/components/delete-button"
import { Header } from "@/components/header"
import { TransactionForm } from "@/components/transaction-form"
import { Card, CardContent } from "@/components/ui/card"
import { moneyToInput, toDateInput } from "@/lib/format"
import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/session"

export default async function EditTransactionPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const user = await requireUser()
  const { id } = await params

  // id E userId: se a transação for de outro usuário, não é encontrada (404).
  const transaction = await prisma.transaction.findFirst({
    where: { id, userId: user.id },
  })
  if (!transaction) {
    notFound()
  }

  const categories = await prisma.category.findMany({
    where: { userId: user.id },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  })

  return (
    <>
      <Header
        eyebrow="Movimentações"
        title="Editar movimentação"
      />
      <Card>
        <CardContent className="flex flex-col gap-6">
          <TransactionForm
            action={updateTransaction.bind(null, transaction.id)}
            categories={categories}
            submitLabel="Salvar"
            initial={{
              description: transaction.description,
              type: transaction.type,
              amount: moneyToInput(Number(transaction.amount)),
              date: toDateInput(transaction.date),
              categoryId: transaction.categoryId,
            }}
          />
          <form
            action={deleteTransaction.bind(null, transaction.id)}
            className="border-t pt-4"
          >
            <DeleteButton
              label="Excluir movimentação"
              message="Excluir esta movimentação? Esta ação não pode ser desfeita."
            />
          </form>
        </CardContent>
      </Card>
    </>
  )
}
