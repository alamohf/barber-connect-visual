

## Plano: Aumentar Tamanho das Imagens de Preview na Confirmação

### Objetivo

Aumentar as imagens de preview do corte/barba na tela de confirmação para melhor visualização.

---

### Alterações

| Arquivo | Alteração |
|---------|-----------|
| `src/pages/Confirmation.tsx` | Aumentar dimensões das imagens de `w-28 h-28` para `w-36 h-36` e aumentar tamanho dos ícones de fallback |

---

### Detalhes Técnicos

**Linha 71 e 90** - Containers das imagens:
- **Antes**: `w-28 h-28` (112px)
- **Depois**: `w-36 h-36` (144px)

**Linha 80 e 99** - Ícones de fallback:
- **Antes**: `h-10 w-10`
- **Depois**: `h-12 w-12`

---

### Resultado Visual

As imagens de preview ficarão ~30% maiores, proporcionando uma visualização mais clara do estilo escolhido antes da confirmação final.

