# src/domain

Contratos (tipos e interfaces) compartilhados por todas as features. **Sem React, sem fetch, sem SQL.**

- Dono: dupla Back-end. Mudou um contrato? Abra PR e avise os devs das features.
- Features (`bancada-visual`, `mapa`, `perfil-agendamento`, `assinatura`) importam daqui: `import { Barbearia } from '@/domain'`.
- Implementações reais ficam em `src/infra/neon/` (chamam `api/`). Enquanto não existirem, use um mock **dentro da sua feature**, implementando a interface daqui.
- Não importe uma feature a partir de outra. Se dois devs precisam do mesmo tipo, ele pertence a este diretório.
- **Modelo de dados: duas tabelas** (`barbearias` e `profissionais`). `Estabelecimento` = `Barbearia | Profissional`, diferenciados por `tipo`. O `id` só é único dentro de cada tabela: use sempre `tipo` + `id`. Plano, WhatsApp, Libras e Bancada Visual são da barbearia; `isDeafProfessional` é do profissional.
