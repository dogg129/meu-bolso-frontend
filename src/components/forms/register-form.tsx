"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"
import { authErrorMessage, PASSWORD_MAX, PASSWORD_MIN } from "@/lib/password-rules"
import { EyeIcon, EyeOffIcon } from "@/components/icons"

const formSchema = z
  .object({
    name: z
      .string()
      .min(2, "Informe um nome com pelo menos 2 caracteres.")
      .max(100, "Use até 100 caracteres."),
    email: z.email("Informe um e-mail válido."),
    password: z
      .string()
      .min(PASSWORD_MIN, "A senha deve ter pelo menos 8 caracteres.")
      .max(PASSWORD_MAX, "A senha deve ter no máximo 128 caracteres."),
    confirmPassword: z.string().min(1, "Confirme sua senha."),
    terms: z.boolean().refine((value) => value === true, {
      message: "Aceite os Termos de Uso e a Política de Privacidade.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem.",
    path: ["confirmPassword"],
  })

type FormData = z.infer<typeof formSchema>

export default function RegisterForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  })

  async function onSubmit(data: FormData) {
    setError(null)
    try {
      const signUpData = {
        name: data.name,
        email: data.email,
        password: data.password,
        termsAccepted: data.terms,
      }
      await authClient.signUp.email(
        signUpData,
        {
          onRequest() {
            setLoading(true)
          },
          onSuccess() {
            router.push("/dashboard")
            router.refresh()
          },
          onError(context) {
            setLoading(false)
            setError(authErrorMessage(context.error))
          },
        }
      )
    } catch {
      setLoading(false)
      setError("Não foi possível criar a conta. Verifique a conexão e tente novamente.")
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">Criar conta</CardTitle>
      </CardHeader>
      <CardContent>
        <form id="form-register" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-register-name">Nome</FieldLabel>
                  <Input
                    {...field}
                    id="form-register-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Digite seu nome"
                    autoComplete="name"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-register-email">E-mail</FieldLabel>
                  <Input
                    {...field}
                    id="form-register-email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Digite seu e-mail"
                    autoComplete="email"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-register-password">Senha</FieldLabel>
                  <div className="relative">
                    <Input
                      {...field}
                      id="form-register-password"
                      type={showPassword ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      placeholder="Crie uma senha"
                      autoComplete="new-password"
                      className="pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted-foreground hover:text-foreground"
                      aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    >
                      {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-register-confirm">
                    Confirmar senha
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      {...field}
                      id="form-register-confirm"
                      type={showConfirmation ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      placeholder="Confirme sua senha"
                      autoComplete="new-password"
                      className="pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmation((visible) => !visible)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted-foreground hover:text-foreground"
                      aria-label={showConfirmation ? "Ocultar confirmação da senha" : "Mostrar confirmação da senha"}
                    >
                      {showConfirmation ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="terms"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-start gap-2 text-sm leading-6">
                    <input
                      id="form-register-terms"
                      type="checkbox"
                      className="mt-1 size-4 shrink-0 accent-primary"
                      checked={field.value}
                      onChange={(event) => field.onChange(event.target.checked)}
                      onBlur={field.onBlur}
                      ref={field.ref}
                      aria-label="Concordo com os Termos de Uso e a Política de Privacidade."
                      aria-required="true"
                      aria-invalid={fieldState.invalid}
                    />
                    <p>
                      <label htmlFor="form-register-terms">Concordo com os</label>{" "}
                      <Link
                        href="/terms"
                        className="text-primary underline underline-offset-4"
                      >
                        Termos de Uso
                      </Link>{" "}
                      <label htmlFor="form-register-terms">e a</label>{" "}
                      <Link
                        href="/privacy"
                        className="text-primary underline underline-offset-4"
                      >
                        Política de Privacidade
                      </Link>
                      <label htmlFor="form-register-terms">.</label>
                    </p>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4">
        <Button type="submit" form="form-register" size="lg" disabled={loading}>
          {loading ? "Criando conta..." : "Criar conta"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          <Link href="/login" className="font-medium text-primary underline">
            Entrar
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
