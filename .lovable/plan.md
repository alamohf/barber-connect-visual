

## Plano: Adicionar Opções de Tipo de Degradê (High, Mid, Low Fade) com Fotos

### Resumo

Adicionar uma nova seção de "Tipo de Degradê" na tela de detalhes do corte quando o estilo Degradê for selecionado. Esta seção terá 3 opções (High Fade, Mid Fade, Low Fade) que podem ser personalizadas com fotos pelo barbeiro.

---

### 1. Novo Campo: Tipo de Degradê

**Opções disponíveis:**
- **High Fade** - Degradê alto (começa mais acima na cabeça)
- **Mid Fade** - Degradê médio (altura padrão)
- **Low Fade** - Degradê baixo (começa mais perto da orelha)

Cada opção terá:
- Ícone padrão
- Possibilidade de adicionar foto personalizada
- Possibilidade de editar o nome

---

### 2. Arquivos a Serem Modificados

| Arquivo | Alteração |
|---------|-----------|
| `src/types/barber.ts` | Adicionar tipo `FadeType` e campo `fadeType` em `HaircutDetails` |
| `src/data/barberData.ts` | Adicionar array `fadeTypes` com as 3 opções |
| `src/contexts/CustomStylesContext.tsx` | Adicionar suporte para customização de opções de fade |
| `src/pages/HaircutDetails.tsx` | Adicionar seção de Tipo de Degradê com cards editáveis |
| `src/contexts/SelectionContext.tsx` | Incluir `fadeType` no `initialSelection` |
| `src/pages/Confirmation.tsx` | Exibir o tipo de fade selecionado |

---

### 3. Detalhes Técnicos

**Novo tipo:**
```text
FadeType = 'high' | 'mid' | 'low'
```

**Novo dado em barberData:**
```text
fadeTypes = [
  { id: 'high', label: 'High Fade', icon: 'ArrowUp', description: 'Degradê alto' },
  { id: 'mid', label: 'Mid Fade', icon: 'Minus', description: 'Degradê médio' },
  { id: 'low', label: 'Low Fade', icon: 'ArrowDown', description: 'Degradê baixo' }
]
```

**Estrutura de customização:**
- Reutilizar o sistema já existente em `CustomStylesContext`
- Adicionar tipo `'fadeType'` para diferenciar das customizações de estilos de corte/barba

---

### 4. Fluxo de Uso

1. Cliente seleciona estilo **Degradê** no catálogo
2. Na tela de detalhes, aparece a seção **"Tipo de Degradê"**
3. Exibe 3 cards: High Fade, Mid Fade, Low Fade
4. Cada card tem botão de editar (lápis) para o barbeiro personalizar
5. Ao clicar em editar, abre modal para trocar nome e/ou adicionar foto
6. Cliente escolhe uma das opções
7. Continua o fluxo normal (altura da máquina, etc.)

---

### 5. Componente de Card Editável

Será criado um componente híbrido que combina:
- Funcionalidade de seleção (como OptionButton)
- Funcionalidade de edição com foto (como ServiceCard)

Isso permite que os cards de fade tenham imagens maiores e sejam editáveis.

---

### 6. Validação

O campo `fadeType` será obrigatório para completar o fluxo quando o estilo selecionado for Degradê. O botão "Continuar" só será habilitado quando todas as seleções obrigatórias estiverem completas.

