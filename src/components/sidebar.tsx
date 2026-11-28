"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { logout } from "@/actions/auth"
import {
  HomeIcon,
  LogoutIcon,
  PlusIcon,
  SwapIcon,
  TagIcon,
} from "@/components/icons"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"

const links = [
  { href: "/dashboard", label: "Visão geral", icon: HomeIcon },
  { href: "/transactions", label: "Movimentações", icon: SwapIcon },
  { href: "/transactions/new", label: "Nova movimentação", icon: PlusIcon },
  { href: "/categories", label: "Categorias", icon: TagIcon },
]

// Client Component: precisa do usePathname() para destacar a página atual.
export function Sidebar({ userName }: { userName: string }) {
  const pathname = usePathname()

  function isActive(href: string) {
    if (href === "/transactions") {
      // "Movimentações" também fica ativa na edição, mas não em "nova".
      return (
        pathname === href ||
        (pathname.startsWith("/transactions/") &&
          pathname !== "/transactions/new")
      )
    }
    return pathname === href
  }

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")

  return (
    <>
      {/* Desktop: menu lateral */}
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-sidebar p-4 md:flex">
        <div className="px-2 py-3">
          <Logo />
        </div>
        <p className="mt-6 mb-2 px-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
          Menu principal
        </p>
        <nav aria-label="Menu principal" className="flex flex-col gap-1">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive(href)
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon />
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-3 border-t pt-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
            {initials || "MB"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{userName}</p>
            <p className="text-xs text-muted-foreground">Conta</p>
          </div>
          <form action={logout}>
            <button
              type="submit"
              title="Sair"
              aria-label="Sair"
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <LogoutIcon />
            </button>
          </form>
        </div>
      </aside>

      {/* Celular: barra superior com menu rolável */}
      <div className="border-b bg-sidebar md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Logo />
          <form action={logout}>
            <button
              type="submit"
              aria-label="Sair"
              className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted"
            >
              <LogoutIcon />
              Sair
            </button>
          </form>
        </div>
        <nav aria-label="Menu principal (celular)" className="flex gap-1 overflow-x-auto px-3 pb-3">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium",
                isActive(href)
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground"
              )}
            >
              <Icon width={16} height={16} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}
