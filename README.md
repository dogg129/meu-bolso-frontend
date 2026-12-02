# Meu Bolso — Entrega 3 (Desenvolvimento inicial)

Esta versão do repositório foi organizada para representar o escopo da **Entrega 3 — Desenvolvimento inicial** da avaliação prática de Front-End com Next.js.

O objetivo desta etapa é apresentar a base do projeto: configuração do Next.js, TypeScript, Tailwind CSS e shadcn/ui; organização inicial de diretórios e rotas; layout compartilhado; primeiras telas; e início do planejamento da integração com PostgreSQL e Better Auth.

> **Importante:** esta não é a versão final integrada do Meu Bolso. As telas de login e cadastro são estruturas visuais iniciais, e as áreas de dashboard, movimentações e categorias utilizam conteúdo ilustrativo. Nesta etapa, autenticação real, autorização, persistência e operações CRUD ainda não estão conectadas.

## 1. Tecnologias configuradas

- **Next.js (App Router):** estrutura da aplicação e sistema de rotas.
- **React:** construção dos componentes da interface.
- **TypeScript:** tipagem do projeto.
- **Tailwind CSS:** estilização responsiva.
- **shadcn/ui:** componentes reutilizáveis de interface.
- **PostgreSQL:** banco de dados planejado para persistência.
- **Prisma ORM:** ferramenta selecionada para modelagem e comunicação com o banco.
- **Better Auth:** biblioteca selecionada para a futura implementação da autenticação.
- **Git e GitHub:** versionamento do código-fonte.

## 2. Estrutura de diretórios

```text
meu-bolso/
├── prisma/
│   └── schema.prisma          # Modelo inicial das entidades
├── public/                    # Arquivos estáticos
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── layout.tsx
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── transactions/page.tsx
│   │   │   ├── categories/page.tsx
│   │   │   └── layout.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/                # Componentes shadcn/ui
│   │   ├── auth-shell.tsx
│   │   ├── logo.tsx
│   │   └── stage-sidebar.tsx
│   └── lib/
│       ├── auth.ts            # Ponto inicial reservado ao Better Auth
│       └── utils.ts
├── components.json            # Configuração do shadcn/ui
├── docker-compose.yml         # Serviço PostgreSQL para desenvolvimento
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── prisma.config.ts
└── tsconfig.json
```

## 3. Rotas iniciais

| Rota | Objetivo |
|---|---|
| `/` | Página inicial e apresentação do projeto |
| `/login` | Estrutura visual da tela de login |
| `/register` | Estrutura visual da tela de cadastro |
| `/dashboard` | Estrutura inicial do painel financeiro |
| `/transactions` | Área inicial de movimentações |
| `/categories` | Área inicial de categorias |

Os grupos `(auth)` e `(dashboard)` são Route Groups do App Router. Eles organizam as páginas por finalidade sem acrescentar o nome do grupo à URL.

## 4. Layout e componentes

- `src/app/layout.tsx` define o layout global, idioma, fontes, estilos e provedor de tema.
- `src/app/(auth)/layout.tsx` compartilha a estrutura visual das telas de login e cadastro.
- `src/app/(dashboard)/layout.tsx` compartilha a navegação lateral e a área principal das páginas internas.
- `src/components/ui/` reúne componentes de interface reutilizáveis configurados pelo shadcn/ui.
- Os componentes são Server Components por padrão. O provedor de tema é Client Component por depender de recursos do navegador.

## 5. Início da modelagem do banco

O arquivo `prisma/schema.prisma` contém um primeiro desenho das entidades:

- **User:** representa o usuário da aplicação.
- **Category:** representa as categorias financeiras e possui relação com User.
- **Transaction:** representa uma movimentação e possui relações com User e Category.

O `docker-compose.yml` contém a definição inicial de um serviço PostgreSQL para desenvolvimento local. A conexão efetiva, geração/aplicação das migrations e persistência pela aplicação fazem parte da etapa posterior de integração.

## 6. Início da preparação do Better Auth

A dependência `better-auth` já está incluída no projeto. O arquivo `src/lib/auth.ts` marca o ponto reservado para sua configuração. Nesta versão, o fluxo de cadastro, login, logout, sessão e proteção de páginas ainda não está implementado.

## 7. Executar o projeto

### Pré-requisitos

- Node.js compatível com a versão declarada no `package.json`.
- npm.

### Instalação

```bash
npm install
```

### Executar em desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## 8. Próxima etapa

Na Entrega 4, o projeto deverá avançar da estrutura inicial para a integração funcional: configurar Better Auth, conectar o PostgreSQL por meio do Prisma, proteger páginas e recursos, implementar operações CRUD, validar os dados no servidor e apresentar feedbacks de carregamento, sucesso e erro.

## 9. Observação sobre esta versão

Esta pasta contém uma versão reduzida e preparada para demonstrar o estágio de desenvolvimento inicial. Ela não substitui nem sobrescreve a versão final integrada do projeto.
