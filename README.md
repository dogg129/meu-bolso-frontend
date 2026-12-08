# Meu Bolso

<div align="center">

**Controle financeiro pessoal simples, seguro e organizado.**

Gerencie receitas, despesas e categorias em uma aplicação web construída com Next.js, PostgreSQL e Prisma.

[Funcionalidades](#funcionalidades) •
[Tecnologias](#tecnologias) •
[Instalação](#instalação) •
[Estrutura](#estrutura-do-projeto) •
[Scripts](#scripts-disponíveis)

</div>

---

## Sobre o projeto

**Meu Bolso** é uma aplicação acadêmica de controle financeiro pessoal. O usuário pode criar uma conta, registrar receitas e despesas, organizar categorias e acompanhar a evolução das suas finanças por meio de cards e gráficos.

Cada usuário possui dados isolados dos demais. A aplicação não realiza transferências, não movimenta dinheiro real e não se conecta a contas bancárias.

## Funcionalidades

- Cadastro e login com email e senha
- Logout pela área autenticada
- Aceite dos Termos de Uso e da Política de Privacidade no cadastro
- Dashboard com:
  - saldo geral
  - receitas e despesas gerais
  - saldo, receitas e despesas do mês
  - despesas agrupadas por categoria
  - receitas e despesas dos últimos seis meses
  - movimentações recentes
- Cadastro, edição e exclusão de categorias
- Cadastro, edição, listagem e exclusão de movimentações
- Filtros por período, categoria e tipo
- Navegação responsiva para desktop e celular
- Tema claro e tema escuro
- Páginas públicas de Termos de Uso e Política de Privacidade

## Tecnologias

| Área | Tecnologia |
|---|---|
| Interface | React 19 |
| Framework | Next.js 16, App Router |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS |
| Componentes | Base UI e componentes de UI locais |
| Validação | Zod e React Hook Form |
| Autenticação | Better Auth |
| Banco de dados | PostgreSQL 16 |
| ORM | Prisma 7 |
| Infraestrutura local | Docker Compose |

## Pré-requisitos

- Node.js **20.19 ou superior**
- npm
- Docker Desktop com Docker Compose, ou uma instância PostgreSQL acessível

## Instalação

Clone o repositório e acesse a pasta do projeto:

```powershell
git clone https://github.com/dogg129/meu-bolso-frontend.git
cd meu-bolso-frontend
```

Instale as dependências:

```powershell
npm ci
```

### Configuração das variáveis de ambiente

Crie o arquivo `.env` a partir do modelo:

```powershell
Copy-Item .env.example .env
```

Gere uma senha local para o PostgreSQL e o `BETTER_AUTH_SECRET`:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Configure o arquivo `.env`:

```env
POSTGRES_PASSWORD="SUA_SENHA_LOCAL"
DATABASE_URL="postgresql://meubolso:SUA_SENHA_LOCAL@localhost:5435/meubolso?schema=public"
BETTER_AUTH_SECRET="SEU_SEGREDO_ALEATORIO"
BETTER_AUTH_URL="http://localhost:3000"
```

`POSTGRES_PASSWORD` e a senha presente em `DATABASE_URL` devem ser iguais. Não faça commit do arquivo `.env`.

### Iniciando o banco PostgreSQL

Com o Docker Desktop aberto:

```powershell
docker compose up -d db
docker compose ps
```

Para parar o banco sem apagar os dados:

```powershell
docker compose stop db
```

### Preparando o Prisma

Gere o Prisma Client e aplique as migrations existentes:

```powershell
npm run db:generate
npx prisma validate
npm run db:deploy
npx prisma migrate status
```

O Prisma Client é gerado em `src/generated/prisma` e não precisa ser versionado.

### Executando a aplicação

```powershell
npm run dev
```

Acesse:

```text
http://localhost:3000
```

## Estrutura do projeto

```text
meu-bolso/
├── prisma/
│   ├── migrations/       # Histórico das migrations do banco
│   └── schema.prisma     # Modelos e relacionamentos
├── src/
│   ├── actions/          # Server Actions de autenticação, categorias e movimentações
│   ├── app/              # Rotas e layouts do App Router
│   ├── components/       # Componentes reutilizáveis e componentes de interface
│   ├── generated/        # Cliente Prisma gerado
│   └── lib/              # Autenticação, sessão, Prisma e regras compartilhadas
├── docker-compose.yml
├── package.json
└── README.md
```

### Pastas principais

- `src/app`: páginas e layouts do Next.js.
- `src/components`: formulários, menus, gráficos, cartões e componentes visuais.
- `src/actions`: criação, edição e exclusão de dados no servidor.
- `src/lib`: configuração do Prisma, Better Auth, sessão e funções compartilhadas.
- `prisma`: representação dos dados no PostgreSQL e migrations.

## Rotas da aplicação

| Rota | Função |
|---|---|
| `/` | Página inicial |
| `/login` | Entrada na conta |
| `/register` | Cadastro |
| `/dashboard` | Resumo financeiro |
| `/transactions` | Listagem e filtros das movimentações |
| `/transactions/new` | Nova movimentação |
| `/transactions/[id]/edit` | Edição e exclusão de movimentação |
| `/categories` | Cadastro e gerenciamento de categorias |
| `/terms` | Termos de Uso |
| `/privacy` | Política de Privacidade |

## Segurança e isolamento dos dados

- Toda página privada utiliza `requireUser()` antes de consultar ou alterar dados.
- O identificador do usuário é obtido pela sessão, não enviado pelo formulário.
- Consultas financeiras utilizam `userId` para evitar acesso a dados de outros usuários.
- Categorias são protegidas por regras de nome duplicado e pertencimento ao usuário.
- Categorias utilizadas por movimentações não podem ser excluídas.
- Transações armazenam `amount` como `Decimal(14,2)`.
- Senhas e sessões são gerenciadas pelo Better Auth.
- O arquivo `.env` está excluído do versionamento.

## Scripts disponíveis

| Comando | Função |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria o build de produção |
| `npm start` | Inicia o build de produção |
| `npm run lint` | Executa o ESLint |
| `npm run typecheck` | Executa a verificação TypeScript |
| `npm run db:generate` | Gera o Prisma Client |
| `npm run db:migrate` | Cria uma migration durante o desenvolvimento |
| `npm run db:deploy` | Aplica migrations existentes |
| `npm run db:studio` | Abre o Prisma Studio |

## Build de produção

Antes do build, confira o banco e gere o Prisma Client:

```powershell
npm run db:generate
npm run build
npm start
```

## Observações

- O banco local do Docker usa a porta `5435` para evitar conflito com uma instalação PostgreSQL local.
- Os dados persistidos pelo Docker permanecem no volume `meubolso-data`.
- `npm run db:migrate` é indicado apenas para alterações de schema durante o desenvolvimento.
- Para instalações ou produção, utilize `npm run db:deploy` para aplicar migrations já existentes.
