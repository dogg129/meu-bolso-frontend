import { StageSidebar } from "@/components/stage-sidebar"

// Layout compartilhado das páginas principais. A proteção por sessão será integrada depois.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen md:flex"><StageSidebar /><main id="conteudo" className="min-w-0 flex-1 p-4 md:p-8"><div className="mx-auto flex max-w-5xl flex-col gap-6">{children}</div></main></div>
}
