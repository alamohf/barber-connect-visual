# Barber Connect Visual

Aplicativo web de barbearias acessíveis. Ele junta três ideias:

- **Mapa bilateral:** o cliente encontra barbearias inclusivas (atendimento em Libras) e barbeiros surdos perto dele, com pins diferentes para cada tipo e filtros.
- **Bancada Visual:** na cadeira, o cliente escolhe o corte tocando em fotos e vê um resumo em alto contraste (WCAG AAA, 7:1) com valor e tempo estimados. Rota `/atendimento-visual`.
- **Planos Free e Pro:** o plano Pro tem prioridade no mapa, WhatsApp liberado e Bancada Visual.

**Acompanhe o andamento do time:** https://alamohf.github.io/barber-connect-visual/

## Stack

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Leaflet (OpenStreetMap) e Neon (PostgreSQL serverless com PostGIS).

## Como rodar

Precisa de Node.js e npm.

```sh
git clone https://github.com/alamohf/barber-connect-visual.git
cd barber-connect-visual
git checkout develop
npm install
npm run dev      # abre em http://localhost:8080
```

| Comando | Para quê |
|---|---|
| `npm run dev` | servidor de desenvolvimento |
| `npm test` | roda os testes (Vitest) |
| `npm run lint` | confere o código (ESLint) |
| `npm run build` | gera a versão de produção |

### Banco de dados (Neon)

As migrações ficam em `db/migrations/` e os dados de teste em `db/seed/`. O código do servidor lê a conexão da variável `DATABASE_URL`, que vai em um arquivo **`.env` local**. Esse arquivo já está no `.gitignore`.

> **Nunca commite `.env`, chaves ou senhas.** O repositório é público.

## Onde cada pessoa trabalha

Cada pessoa mexe só na sua pasta. Precisa mexer fora dela? Pode, mas explique na descrição do PR.

| Quem | Pastas |
|---|---|
| Álamo e Samuel (back-end) | `src/domain/`, `src/infra/neon/`, `api/`, `db/` |
| Maria Clara | `src/features/bancada-visual/` |
| Carlos | `src/features/mapa/` |
| Kauan | `src/features/perfil-agendamento/` e `src/features/assinatura/` |

Os tipos e as interfaces compartilhados ficam em `src/domain/` e são importados assim:

```ts
import { Barbearia } from '@/domain';
```

Ainda não existe a API? Faça um mock **dentro da sua própria feature**, implementando a interface de `@/domain`. Uma feature não importa outra feature. Se duas pessoas precisam do mesmo tipo, ele pertence a `src/domain/`: abra um PR lá e marque o Álamo.

## Fluxo de trabalho

1. `git checkout develop && git pull`
2. `git checkout -b feat/<sua-feature>`
3. Trabalhe na sua pasta e rode `npm run lint` e `npm test`.
4. `gh pr create --base develop`, ou abra o PR no GitHub escolhendo a base **`develop`**.
5. Espere a revisão do Álamo. **Nunca abra PR para a `main`.**

A `main` recebe só o que o Álamo promove. O painel de andamento é gerado a partir de `.github/` e só muda por PR para a `main`.
