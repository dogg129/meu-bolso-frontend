"use client"

import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"

// Botão de envio que mostra "carregando" enquanto o formulário é processado.
export function SubmitButton({
  children,
  pendingText = "Salvando...",
}: {
  children: React.ReactNode
  pendingText?: string
}) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? pendingText : children}
    </Button>
  )
}
