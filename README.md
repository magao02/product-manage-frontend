# Product Manager Frontend — Documentação Técnica

## Resumo

**Projeto:** SPA/SSR frontend para gerenciamento de produtos, construído com Next.js.  
**Stack principal:** Next.js (App Router), React 19, TypeScript 5, Tailwind CSS v4, Zustand, MSW.  
**Objetivo:** Listar, filtrar, ordenar, criar produtos e gerenciar estado global de forma consistente, mantendo padrões de arquitetura limpa e separação de responsabilidades.  

---

## Estrutura do Projeto

- Código-fonte: `src/`  
- Arquivo de entrada do frontend: `app/page.tsx`  
- Layout global: `app/layout.tsx`  
- Estilos globais: `globals.css`  

**Decisão:** manter `src/` como raiz da lógica do aplicativo, separando front-end de infra mocks/testes. Facilita manutenção, escalabilidade e testes.  

---
# Fluxo arquitetural

  UI (Components)
    ↕
  Store (Zustand)
    ↕
  Server Actions (createProduct / listProducts)
    ↕
  Infra (getProduct.api / postProduct.api)
    ↕
  Mock (MSW / Route Handlers)

## Arquitetura e decisões principais

### 1. Framework

- **Next.js App Router**: permite Server Components, Server Actions e SSR, facilitando melhor desempenho, segurança e SEO.  
- **Decisão:** uso do App Router para alinhar com práticas modernas de Next.js e arquiteturas híbridas SSR/CSR.  

### 2. Comunicação com API

- **Cliente HTTP:** axios utilizado na camada de infraestrutura (`getProduct.api.ts`, `postProduct.api.ts`).  
- **Decisão arquitetural:** separar camada de infraestrutura da UI. Isso permite que os componentes consumam apenas dados prontos, sem se preocupar com detalhes de comunicação HTTP.  
- **Benefício:** facilita trocar a fonte de dados no futuro (mock → real API, REST → GraphQL) sem alterar componentes.

### 3. Server Actions / Server Components

- **Localização:** `src/actions/products/createProduct.ts` e `listProducts.ts`.  
- **Decisão:** toda lógica sensível ou de IO é movida para Server Actions.  
- **Benefícios:**
  - Segurança (não expõe credenciais ou lógica crítica ao client)  
  - Performance (Server Actions rodando no server evitam round-trips desnecessárias)  
  - Simplicidade no client: store apenas consome ações e mantém estado  

### 4. Estado do cliente

- **Gerenciador de estado:** [Zustand] (`product.store.ts`)  
- **Decisão:** escolha por sua simplicidade e baixo boilerplate, adequado para SPA com estado global simples (produtos, filtros, paginação).  
- **Arquitetura:** store expõe métodos claros (`load`, `add`, `setFilter`, `setOrder`, `setPage`) e getters (`getVisible`, `getFilteredCount`), mantendo regras de negócio fora dos componentes.

### 5. Componentes

- **Decisão:** UI desacoplada da lógica, componentes pequenos e composáveis. Facilita testes unitários e snapshots.  

### 6. Tipos TypeScript

- Arquivos centrais: `product.ts` e `product.filters.ts`.  
- **Decisão:** tipos compartilhados entre client e infra → evita inconsistências, erros em runtime e aumenta segurança de tipo.

### 7. Estilização

- Tailwind CSS v4 + PostCSS  
- Estilos globais em `globals.css`  
- **Decisão:** utilitários Tailwind permitem consistência visual e rápida prototipagem, mantendo componentes pequenos sem CSS excessivo.

### 8. Testes e Mocks

- **MSW (Mock Service Worker)** em `src/mocks/` para simulação de API durante desenvolvimento.  
- **Decisão:** permite desenvolvimento offline, testes E2E e cenários controlados sem depender de backend real.   

### 9. Lint / Qualidade de código

- **ESLint:** `eslint-config-next`  
- **Decisão:** seguir recomendações Next.js + TypeScript para Core Web Vitals, acessibilidade e consistência.  

---

## Como rodar o projeto

```bash
npm install
npm run dev     # desenvolvimento
npm run build   # build produção
npm run start   # start produção
npm run lint    # lint