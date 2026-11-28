import { AlertIcon, CheckIcon } from "@/components/icons"

const MESSAGES: Record<string, string> = {
  created: "Registro criado.",
  updated: "Alterações salvas.",
  deleted: "Registro excluído.",
  "in-use": "A categoria possui movimentações e não pode ser excluída.",
  "not-found": "Registro não encontrado.",
  failed: "Não foi possível concluir a operação. Tente novamente.",
}

// Mostra o aviso de sucesso (?msg=...) ou de erro (?error=...) vindo da URL.
export function Notice({
  msg,
  error,
  kind,
}: {
  msg?: string
  error?: string
  kind?: "transaction" | "category"
}) {
  let text = error ? MESSAGES[error] : msg ? MESSAGES[msg] : undefined
  if (kind === "transaction" && msg === "created") text = "Movimentação criada."
  if (kind === "transaction" && msg === "updated") text = "Movimentação atualizada."
  if (kind === "transaction" && msg === "deleted") text = "Movimentação excluída."
  if (kind === "category" && msg === "created") text = "Categoria criada."
  if (kind === "category" && msg === "updated") text = "Categoria atualizada."
  if (kind === "category" && msg === "deleted") text = "Categoria excluída."
  if (!text) return null

  const isError = Boolean(error)
  return (
    <div
      role={isError ? "alert" : "status"}
      className={
        isError
          ? "flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
          : "flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"
      }
    >
      {isError ? <AlertIcon /> : <CheckIcon />}
      {text}
    </div>
  )
}
