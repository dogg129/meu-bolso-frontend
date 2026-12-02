import { AuthShell } from "@/components/auth-shell"

// Nesta etapa, as telas de autenticação são apenas a estrutura inicial da interface.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen items-center justify-center p-4"><AuthShell>{children}</AuthShell></div>
}
