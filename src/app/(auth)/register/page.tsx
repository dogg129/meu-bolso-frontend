import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { buttonVariants } from "@/components/ui/button"

export default function RegisterPage() {
  return <Card><CardHeader><CardTitle>Criar conta</CardTitle><CardDescription>Estrutura inicial do formulário de cadastro.</CardDescription></CardHeader><CardContent className="space-y-4"><Field><FieldLabel htmlFor="name">Nome</FieldLabel><Input id="name" placeholder="Seu nome" /></Field><Field><FieldLabel htmlFor="email">E-mail</FieldLabel><Input id="email" type="email" placeholder="voce@email.com" /></Field><Field><FieldLabel htmlFor="password">Senha</FieldLabel><Input id="password" type="password" placeholder="Crie uma senha" /></Field><p className="text-xs text-muted-foreground">O cadastro e a persistência serão implementados na etapa de integração.</p><button type="button" disabled className={buttonVariants({ className: "w-full opacity-60" })}>Cadastrar (em desenvolvimento)</button><p className="text-center text-sm text-muted-foreground">Já tem uma conta? <Link className="text-primary underline" href="/login">Entrar</Link></p></CardContent></Card>
}
