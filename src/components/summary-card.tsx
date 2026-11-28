import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Server Component: um cartão de resumo (saldo, receitas ou despesas).
export function SummaryCard({
  title,
  value,
  hint,
  icon,
  highlight = false,
}: {
  title: string
  value: string
  hint?: string
  icon: React.ReactNode
  highlight?: boolean
}) {
  return (
    <Card
      className={cn(
        "gap-3",
        highlight && "bg-primary text-primary-foreground ring-0"
      )}
    >
      <div className="flex items-center justify-between px-6">
        <p
          className={cn(
            "text-sm",
            highlight ? "text-primary-foreground/90" : "text-muted-foreground"
          )}
        >
          {title}
        </p>
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-lg",
            highlight ? "bg-white/20" : "bg-accent text-accent-foreground"
          )}
        >
          {icon}
        </span>
      </div>
      <p className="px-6 text-2xl font-semibold tracking-tight">{value}</p>
      {hint ? (
        <p
          className={cn(
            "px-6 text-xs",
            highlight ? "text-primary-foreground/90" : "text-muted-foreground"
          )}
        >
          {hint}
        </p>
      ) : null}
    </Card>
  )
}
