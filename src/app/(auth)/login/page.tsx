import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { buttonVariants } from "@/components/ui/button"

export default function LoginPage() {
  return <Card><CardHeader><CardTitle>Entrar</CardTitle><CardDescription>Área inicial de acesso ao Meu Bolso.</CardDescription></CardHeader><CardContent className="space-y-4"><Field><FieldLabel htmlFor="email">E-mail</FieldLabel><Input id="email" type="email" placeholder="voce@email.com" /></Field><Field><FieldLabel htmlFor="password">Senha</FieldLabel><Input id="password" type="password" placeholder="Sua senha" /></Field><p className="text-xs text-muted-foreground">A autenticação será integrada na próxima etapa.</p><button type="button" disabled className={buttonVariants({ className: "w-full opacity-60" })}>Entrar (em desenvolvimento)</button><p className="text-center text-sm text-muted-foreground">Ainda não tem conta? <Link className="text-primary underline" href="/register">Criar cadastro</Link></p></CardContent></Card>
}
