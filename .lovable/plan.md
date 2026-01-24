

## Plano: Personalização de Estilos com Fotos e Opções por Tipo de Corte

### Resumo das Alterações

Este plano implementa a capacidade do barbeiro personalizar os estilos de corte e barba diretamente nos cards, além de ajustar as opções de detalhes conforme o tipo de corte selecionado.

---

### 1. Sistema de Edição de Estilos com Fotos

**O que será feito:**
- Adicionar um botão de edição (ícone de lápis) em cada card de estilo
- Ao clicar, abrir um modal/dialog onde o barbeiro pode:
  - Alterar o nome do estilo
  - Fazer upload de uma foto do dispositivo
- As fotos serão armazenadas localmente no navegador (IndexedDB/localStorage) para funcionar offline
- Os estilos personalizados são salvos separadamente dos estilos padrão

**Arquivos a serem modificados/criados:**
- `src/components/ServiceCard.tsx` - Adicionar botão de editar
- `src/components/StyleEditModal.tsx` - Novo componente para edição
- `src/contexts/CustomStylesContext.tsx` - Novo contexto para gerenciar estilos customizados
- `src/types/barber.ts` - Atualizar tipos para incluir campo de imagem

---

### 2. Opções Condicionais por Tipo de Corte

**Degradê (fade):**
- Método de corte: Apenas "Máquina" (remover tesoura)
- Altura da máquina: 0.5 | 1.0 | 1.5 | 2 | 3 | 4
- Laterais: Reto | Navalhado (remover degradê)
- Acabamento: Apenas "Marcado" (remover natural)

**Social:**
- Método de corte: Tesoura | Máquina (manter ambos)
- Altura da máquina: 0.5 | 1.0 | 1.5 | 2 | 3 | 4
- Laterais: Degradê | Reto | Navalhado (manter todas)
- Acabamento: Natural | Marcado (manter ambos)

**Outros estilos:**
- Mantêm as opções padrão atuais

**Arquivos a serem modificados:**
- `src/data/barberData.ts` - Atualizar alturas de máquina
- `src/types/barber.ts` - Atualizar tipos de altura de máquina
- `src/pages/HaircutDetails.tsx` - Lógica condicional baseada no estilo selecionado
- `src/pages/Confirmation.tsx` - Atualizar para refletir novas opções

---

### 3. Detalhes Técnicos

**Estrutura de dados para estilos customizados:**
```text
CustomStyle {
  id: string
  name: string
  imageData: string (base64 para funcionar offline)
  originalId?: string (referência ao estilo original)
}
```

**Novas alturas de máquina:**
```text
'0.5' | '1.0' | '1.5' | '2' | '3' | '4'
```

**Configuração de opções por estilo:**
```text
styleConfigs = {
  fade: {
    methods: ['machine'],
    sideStyles: ['straight', 'razor'],
    finishStyles: ['defined']
  },
  social: {
    methods: ['scissors', 'machine'],
    sideStyles: ['fade', 'straight', 'razor'],
    finishStyles: ['natural', 'defined']
  },
  default: { ... todas as opções }
}
```

**Armazenamento de imagens offline:**
- Usar `localStorage` para dados pequenos (nomes, configurações)
- Usar IndexedDB ou compressão base64 para imagens (mantém funcionamento offline)

---

### 4. Fluxo de Uso

**Edição de estilo:**
1. Barbeiro toca no botão de editar no card
2. Modal abre com campos para nome e foto
3. Barbeiro escolhe foto da galeria ou câmera
4. Ao salvar, o estilo é atualizado visualmente
5. Clientes veem a versão personalizada

**Seleção de corte:**
1. Cliente escolhe estilo (ex: Degradê)
2. Tela de detalhes mostra apenas opções aplicáveis ao estilo
3. Campos obrigatórios são pré-selecionados quando há apenas uma opção

---

### 5. Arquivos a Serem Criados/Modificados

| Arquivo | Ação | Descrição |
|---------|------|-----------|
| `src/types/barber.ts` | Modificar | Atualizar tipos de MachineHeight e adicionar CustomStyle |
| `src/data/barberData.ts` | Modificar | Novas alturas de máquina + configuração por estilo |
| `src/contexts/CustomStylesContext.tsx` | Criar | Gerenciar estilos personalizados |
| `src/components/StyleEditModal.tsx` | Criar | Modal para editar nome e foto |
| `src/components/ServiceCard.tsx` | Modificar | Adicionar botão de editar e suporte a imagem |
| `src/pages/HaircutCatalog.tsx` | Modificar | Integrar com estilos customizados |
| `src/pages/BeardCatalog.tsx` | Modificar | Integrar com estilos customizados |
| `src/pages/HaircutDetails.tsx` | Modificar | Lógica condicional por tipo de corte |
| `src/pages/Confirmation.tsx` | Modificar | Atualizar labels das novas opções |
| `src/App.tsx` | Modificar | Adicionar CustomStylesProvider |

---

### 6. Considerações de Acessibilidade

- Botão de editar terá aria-label descritivo
- Modal acessível com foco gerenciado
- Input de arquivo funciona em dispositivos móveis
- Feedback visual ao salvar alterações

