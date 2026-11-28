# Meu Bolso — Controle Financeiro Pessoal

Meu Bolso é uma aplicação web para organizar receitas e despesas pessoais, acompanhar categorias e visualizar resumos financeiros. Os registros são inseridos pelo usuário; o sistema não é uma instituição financeira, não movimenta dinheiro e não se conecta a contas bancárias.

## Funcionalidades

- Cadastro, login e logout com Better Auth.
- Dashboard com totais gerais e mensais, gráficos e movimentações recentes.
- Criação, edição, listagem, filtragem e exclusão de receitas e despesas.
- Gerenciamento de categorias pessoais.
- Isolamento dos dados por usuário autenticado.
- Páginas públicas de Termos de Uso e Política de Privacidade.

## Tecnologias

Next.js App Router, React, TypeScript, Tailwind CSS, Better Auth, Prisma ORM e PostgreSQL. Os formulários usam Zod e React Hook Form; os testes automatizados usam `node:test`.

## Pré-requisitos

- Node.js `>=20.19.0` (mínimo declarado em `package.json`).
- Node.js 22.18 ou superior recomendado para executar também os testes TypeScript diretamente.
- npm.
- PostgreSQL 16 ou Docker Desktop com Docker Compose.

## Configuração local — Windows PowerShell

Abra o PowerShell na pasta do projeto, que contém `package.json`:

```powershell
Set-Location "C:\caminho\para\meu-bolso"
```

### 1. Instalar dependências

```powershell
npm ci
```

### 2. Configurar as variáveis de ambiente

Crie o arquivo local e substitua os placeholders:

```powershell
Copy-Item .env.example .env
notepad .env
```

Para usar o PostgreSQL do Docker Compose, defina uma senha local em `POSTGRES_PASSWORD` e use exatamente a mesma senha na `DATABASE_URL`. O Compose não tem senha padrão: ele não inicia se `POSTGRES_PASSWORD` não estiver definida. Gere uma senha hexadecimal local para esses dois campos:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Use um valor aleatório diferente para `BETTER_AUTH_SECRET`:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Para um PostgreSQL já existente, configure `DATABASE_URL` com os dados fornecidos pelo administrador; `POSTGRES_PASSWORD` é necessária apenas para o Compose. Não compartilhe o `.env`, não o inclua em commits e não reutilize os segredos em produção. `BETTER_AUTH_URL` deve corresponder ao endereço local da aplicação, normalmente `http://localhost:3000`.

### 3. Iniciar PostgreSQL com Docker (opcional)

Se já tiver um PostgreSQL acessível, pule esta etapa. Para usar o Compose, abra o Docker Desktop e execute:

```powershell
docker compose up -d db
docker compose ps
```

O Compose é destinado ao desenvolvimento local e lê `POSTGRES_PASSWORD` do `.env` na raiz do projeto. Para parar o banco sem remover o volume:

```powershell
docker compose stop db
```

### 4. Gerar o Prisma Client e aplicar as migrations

```powershell
npm run db:generate
npx prisma validate
npx prisma migrate status
npm run db:deploy
npx prisma migrate status
```

`npm ci` não gera o Prisma Client automaticamente neste projeto. Execute `npm run db:generate` antes de `npm run build` ou de qualquer comando que dependa do cliente gerado. A configuração Prisma lê `DATABASE_URL` do `.env` para migrations; `prisma generate` não precisa conectar ao banco.

Em um banco recém-criado, o status indicar migrations pendentes antes do primeiro `migrate deploy` é esperado. `migrate deploy` aplica as migrations existentes em `prisma/migrations`; não cria novas migrations. Confira `DATABASE_URL` antes de executar e não use `prisma migrate reset` em um banco com dados que devem ser preservados.

`npm run db:migrate` executa `prisma migrate dev`: use-o somente no desenvolvimento local quando houver uma alteração de schema que precise gerar uma migration. Não substitui `migrate deploy` na instalação ou em produção.

### 5. Iniciar a aplicação

```powershell
npm run dev
```

Acesse <http://localhost:3000>. Encerre o servidor com `Ctrl+C` no terminal em que ele está rodando.

## Scripts úteis

| Comando | Descrição |
|---|---|
| `npm test` | Testes de datas e cálculos financeiros |
| `npm run typecheck` | Verificação TypeScript |
| `npm run lint` | ESLint |
| `npm run build` | Build de produção |
| `npm run db:generate` | Gera o Prisma Client |
| `npm run db:deploy` | Aplica migrações existentes |
| `npm run db:studio` | Abre Prisma Studio |

O Prisma Client em `src/generated/prisma` é gerado localmente por `npx prisma generate` e não precisa ser versionado.

## Segurança e arquivos locais

O arquivo `.env` contém valores locais e está ignorado pelo Git. O `.env.example` contém apenas placeholders: substitua-os no `.env` e nunca coloque credenciais reais no template ou no repositório. O banco definido pelo Docker Compose é apenas para desenvolvimento local.
