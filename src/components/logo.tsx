import { WalletIcon } from "@/components/icons"

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <WalletIcon />
      </span>
      <span className="text-lg leading-tight font-semibold">Meu Bolso</span>
    </div>
  )
}
