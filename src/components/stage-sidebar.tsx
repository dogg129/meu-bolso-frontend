import Link from "next/link"
import { Logo } from "@/components/logo"

const links = [
  ["/dashboard", "Visão geral"],
  ["/transactions", "Movimentações"],
  ["/categories", "Categorias"],
]

export function StageSidebar() {
  return <aside className="border-b bg-sidebar p-4 md:min-h-screen md:w-64 md:border-r md:border-b-0"><div className="px-2 py-3"><Logo /></div><p className="mb-2 mt-6 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Menu principal</p><nav className="flex gap-2 overflow-x-auto md:flex-col">{links.map(([href, label]) => <Link key={href} href={href} className="shrink-0 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">{label}</Link>)}</nav><div className="mt-6 border-t pt-4 text-xs text-muted-foreground">Protótipo de interface · Entrega 3</div></aside>
}
