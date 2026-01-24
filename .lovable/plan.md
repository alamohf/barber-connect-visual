

## Plano: Aumentar Tamanho das Imagens nos Cards de Estilos

### O que será alterado

Aumentar o tamanho das imagens/fotos nos cards de estilos de corte e barba para ficarem mais visíveis e impactantes para o usuário.

---

### Mudanças de Tamanho

**Tamanho atual:**
- Cards padrão (catálogo): 64x64 pixels (h-16 w-16)
- Cards grandes (tela inicial): 80x80 pixels (h-20 w-20)

**Novo tamanho:**
- Cards padrão (catálogo): 128x128 pixels (h-32 w-32)
- Cards grandes (tela inicial): 160x160 pixels (h-40 w-40)

---

### Arquivo a ser modificado

| Arquivo | Alteração |
|---------|-----------|
| `src/components/ServiceCard.tsx` | Aumentar as classes de tamanho de h-16/w-16 para h-32/w-32 (padrão) e h-20/w-20 para h-40/w-40 (grande) |

---

### Impacto Visual

Os cards de estilo de corte e barba exibirão imagens maiores e mais claras, facilitando a identificação visual do estilo desejado tanto pelo cliente quanto pelo barbeiro.

