# Kurio

Marketplace de NFTs desenvolvido com React, TypeScript e Vite. O projeto permite explorar ativos digitais, visualizar coleções, filtrar NFTs, ordenar resultados e navegar pelo catálogo.

**Status:** Em desenvolvimento.

---

## Tecnologias

| Tecnologia       | Utilização                          |
| ---------------- | ----------------------------------- |
| React 19         | Construção da interface             |
| TypeScript 6     | Tipagem estática                    |
| Vite 8           | Build e servidor de desenvolvimento |
| Tailwind CSS 4   | Estilização                         |
| shadcn/ui        | Componentes de interface            |
| Base UI          | Primitivos de interface             |
| Lucide React     | Ícones                              |
| TanStack Router  | Rotas e parâmetros de pesquisa      |
| TanStack Query   | Cache e gerenciamento de consultas  |
| Axios            | Requisições HTTP                    |
| MSW 3.0.8        | Simulação de API                    |
| Playwright       | Testes End-to-End                   |
| Socket.IO Client | Comunicação em tempo real           |

### Ferramentas adicionais

- Yarn 4.12.0
- ESLint 10
- Geist Variable
- Roboto Mono
- class-variance-authority
- clsx
- tailwind-merge
- tw-animate-css

---

## Pré-requisitos

Antes de começar, tenha instalado:

- Node.js
- Yarn 4.12.0
- Git

---

## Instalação

Clone o repositório:

```bash
git clone https://github.com/fabianomarcos/arte_digital.git
```

Entre na pasta:

```bash
cd arte_digital
```

Instale as dependências:

```bash
yarn install
```

Instale os navegadores do Playwright:

```bash
yarn playwright install
```

Para instalar somente o Chromium:

```bash
yarn playwright install chromium
```

---

## Executando o projeto

Inicie o servidor de desenvolvimento:

```bash
yarn dev
```

Por padrão, o Vite disponibiliza a aplicação em:

```text
http://localhost:5173
```

Para gerar a versão de produção:

```bash
yarn build
```

Para visualizar a versão compilada:

```bash
yarn preview
```

---

## Scripts disponíveis

| Comando                | Descrição                                       |
| ---------------------- | ----------------------------------------------- |
| `yarn dev`             | Inicia o ambiente de desenvolvimento            |
| `yarn build`           | Executa a verificação TypeScript e gera o build |
| `yarn lint`            | Executa o ESLint                                |
| `yarn test:e2e`        | Executa todos os testes E2E                     |
| `yarn test:e2e:ui`     | Abre a interface do Playwright                  |
| `yarn test:e2e:report` | Exibe o relatório dos testes                    |
| `yarn preview`         | Inicia o servidor de preview                    |

### Executar testes específicos

Todos os testes:

```bash
yarn test:e2e
```

Somente os testes do marketplace:

```bash
yarn playwright test tests/e2e/home/marketplace-filters.spec.ts
```

Somente os testes do grid:

```bash
yarn playwright test tests/e2e/home/nft-grid.spec.ts
```

Executar um teste pelo nome:

```bash
yarn playwright test -g "nome do teste"
```

Abrir o Playwright em modo visual:

```bash
yarn test:e2e:ui
```

Visualizar relatório:

```bash
yarn test:e2e:report
```

---

## Variáveis de ambiente

O Axios utiliza a variável `VITE_API_URL` para configurar a URL da API.

Exemplo de arquivo `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Quando não configurada, a aplicação utiliza `/api` como endereço padrão.

Para habilitar mocks por variável de ambiente:

```env
VITE_ENABLE_MOCKS=enable
```

No ambiente de desenvolvimento, o MSW também é habilitado automaticamente.

---

## Funcionalidades implementadas

### Catálogo de NFTs

- Exibição de NFTs em grid.
- Cards com imagem, nome, coleção e preço.
- Navegação para detalhes.
- Paginação.
- Skeleton durante carregamento.
- Tratamento de erros.
- Opção de tentar novamente.
- Estado vazio quando não existem resultados.

### Filtros

- Categoria.
- Rede blockchain.
- Faixa de preço.
- Combinação de filtros.
- Limpeza de filtros.
- Preservação dos filtros após recarregar.
- Preservação durante a paginação.
- Reinicialização da página ao aplicar novos filtros.

### Abas

| Aba               | Identificador | Comportamento                    |
| ----------------- | ------------- | -------------------------------- |
| Todos os NFTs     | `all`         | Catálogo com opções de ordenação |
| Novos lançamentos | `newest`      | Ordenação por data               |
| Em alta           | `trending`    | Ordenação por popularidade       |

Os filtros são preservados durante a troca de abas.

### Ordenação

| Opção                 | Parâmetro    | Comportamento           |
| --------------------- | ------------ | ----------------------- |
| Listados recentemente | `recent`     | Data decrescente        |
| Mais antigos          | `oldest`     | Data crescente          |
| Menor preço           | `price-asc`  | Preço crescente         |
| Maior preço           | `price-desc` | Preço decrescente       |
| Mais populares        | `trending`   | Avaliações decrescentes |

---

## Gerenciamento de dados

### Axios

As requisições HTTP são centralizadas em uma instância Axios:

```ts
import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})
```

### TanStack Query

Responsável pelo gerenciamento das consultas, cache, atualização e estados de carregamento.

Configuração atual:

```ts
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 30,
      gcTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
})
```

---

## Mock Service Worker

O MSW é utilizado para interceptar requisições e simular respostas da API.

Funcionalidades simuladas:

- Listagem de NFTs.
- Consulta de detalhes.
- NFTs em destaque.
- Filtragem por categoria e rede.
- Filtragem por preço.
- Ordenação.
- Paginação.
- Simulação de erros.
- Simulação de resultados vazios.

### Cenários E2E

| Cenário              | Descrição                                                      |
| -------------------- | -------------------------------------------------------------- |
| `nft-error-recovery` | Simula erros nas primeiras requisições e recuperação posterior |
| `nft-empty`          | Simula uma resposta sem resultados                             |

O worker é inicializado antes da montagem da aplicação, garantindo que as requisições sejam interceptadas durante os testes.

---

## Testes End-to-End

Os testes utilizam Playwright para validar os principais fluxos da aplicação.

### Filtros e paginação

- [x] Filtro por categoria.
- [x] Filtro por rede.
- [x] Filtro por faixa de preço.
- [x] Combinação de filtros.
- [x] Limpeza de filtros.
- [x] Persistência após recarregar.
- [x] Preservação durante a paginação.
- [x] Reinicialização da paginação.
- [x] Preservação dos filtros ao trocar de aba.
- [x] Aplicação dos filtros na API em Novos lançamentos.
- [x] Aplicação dos filtros na API em Em alta.
- [x] Limpeza de filtros nas três abas.

### Ordenação

- [x] Listados recentemente.
- [x] Mais antigos.
- [x] Menor preço.
- [x] Maior preço.
- [x] Mais populares.
- [x] Novos lançamentos por data.
- [x] Em alta por popularidade.

### Grid de NFTs

- [x] Skeleton de carregamento.
- [x] Estado vazio.
- [x] Tratamento de erro.
- [x] Recuperação após erro.
- [x] Exibição dos resultados.
- [x] Exibição dos cards.
- [x] Navegação para detalhes.
- [x] Controles de paginação.
- [x] Navegação entre páginas.
- [x] Preservação de filtros e ordenação.

### Em validação

- [ ] Recuperação dos resultados após limpar filtros no estado vazio.
- [ ] Revisão completa da suíte E2E após os últimos ajustes.

---

## Acessibilidade

O desenvolvimento dos componentes considera:

- HTML semântico.
- Labels associados aos campos.
- Navegação por teclado.
- Indicadores de foco visíveis.
- Atributos ARIA adequados.
- Links com nomes acessíveis.
- Estados de carregamento e erro identificáveis.

---

## Estrutura do projeto

Organização conceitual por funcionalidades:

```text
src/
├── app/
│   ├── providers/
│   ├── router/
│   └── lib/
│
├── features/
│   ├── nft-catalog/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── mocks/
│   │   └── types/
│   │
│   └── marketplace/
│       └── types/
│
├── mocks/
│   ├── browser.ts
│   ├── handlers.ts
│   ├── e2e-scenarios.ts
│   ├── data/
│   └── handlers/
│
└── main.tsx

tests/
└── e2e/
    └── home/
        ├── marketplace-filters.spec.ts
        └── nft-grid.spec.ts
```

_Estrutura ilustrativa, sujeita à conferência com a árvore real do repositório._

---

## Qualidade de código

Execute o ESLint:

```bash
yarn lint
```

Verifique os tipos e gere o build:

```bash
yarn build
```

Execute os testes E2E:

```bash
yarn test:e2e
```

---

## Próximas etapas

- [ ] Finalizar os testes de recuperação do estado vazio.
- [ ] Revisar toda a suíte Playwright.
- [ ] Ampliar testes de acessibilidade.
- [ ] Integrar uma API real.
- [ ] Validar o fluxo completo de detalhes dos NFTs.
- [ ] Revisar desempenho e experiência do usuário.

---

## Licença

Projeto em desenvolvimento. Informações sobre licenciamento serão adicionadas posteriormente.

---

**Kurio — Feito para colecionadores, criadores e cultura.**
