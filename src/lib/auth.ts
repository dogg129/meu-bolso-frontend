import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { nextCookies } from "better-auth/next-js"
import { prisma } from "@/lib/prisma"
import { DEFAULT_CATEGORIES } from "@/lib/category-style"
import { logError } from "@/lib/log"
import { PASSWORD_MAX, PASSWORD_MIN } from "@/lib/password-rules"

const legalAcceptancePlugin = {
  id: "legal-acceptance",
  hooks: {
    before: [
      {
        matcher: (context: { path?: string }) =>
          context.path === "/sign-up/email",
        handler: createAuthMiddleware(async (context) => {
          if (
            !context.body ||
            typeof context.body !== "object" ||
            context.body.termsAccepted !== true
          ) {
            throw new APIError("BAD_REQUEST", {
              message:
                "Aceite os Termos de Uso e a Política de Privacidade.",
            })
          }
        }),
      },
    ],
  },
}

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    // Regras explícitas (iguais às do formulário), sem depender do padrão da biblioteca.
    minPasswordLength: PASSWORD_MIN,
    maxPasswordLength: PASSWORD_MAX,
  },
  databaseHooks: {
    user: {
      create: {
        // Depois que o usuário é criado, damos a ele um conjunto inicial de
        // categorias (as mesmas do protótipo). Ele pode editar ou apagar depois.
        after: async (user) => {
          try {
            await prisma.category.createMany({
              data: DEFAULT_CATEGORIES.map((name) => ({ name, userId: user.id })),
              skipDuplicates: true,
            })
          } catch (error) {
            // Se falhar, o cadastro continua; o usuário pode criar categorias à mão.
            logError("falha ao criar categorias iniciais", error)
          }
        },
      },
    },
  },
  // nextCookies: permite que o Better Auth grave/apague cookies dentro de
  // Server Actions (como o logout). Deve ser o ÚLTIMO plugin da lista.
  plugins: [legalAcceptancePlugin, nextCookies()],
})
