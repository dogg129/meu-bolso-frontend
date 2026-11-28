"use client"

import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { TrashIcon } from "@/components/icons"

// Botão de excluir: pede confirmação antes de enviar o formulário.
export function DeleteButton({
  label,
  message,
  iconOnly = false,
}: {
  label: string
  message: string
  iconOnly?: boolean
}) {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      variant="destructive"
      size={iconOnly ? "icon-sm" : "default"}
      disabled={pending}
      aria-label={label}
      title={label}
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault()
      }}
    >
      <TrashIcon />
      {iconOnly ? null : pending ? "Excluindo..." : label}
    </Button>
  )
}
