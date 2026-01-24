

## Plano: Corrigir Layout dos Cards de Tipo de Degradê

### Problema

Os cards de "Tipo de Degradê" estão exibindo as imagens de forma incorreta:
- Imagens ultrapassando os limites do card
- Desalinhamento vertical (imagens ficam "flutuando" acima do card)
- Botão de edição mal posicionado sobre a imagem

---

### Solução

Ajustar o componente `ServiceCard` para que as imagens fiquem corretamente contidas e centralizadas dentro dos cards.

---

### Alterações no ServiceCard.tsx

**1. Adicionar overflow-hidden ao container do card:**
O card precisa ter `overflow-hidden` para garantir que a imagem não ultrapasse seus limites.

**2. Reduzir tamanho da imagem para caber melhor no card:**
- Alterar de `h-32 w-32` para `h-24 w-24` no tamanho padrão
- Manter proporção adequada com o restante do card

**3. Garantir alinhamento central:**
- Adicionar `mx-auto` para centralizar horizontalmente
- Ajustar o `border-radius` da imagem para combinar com o design

**4. Posicionar botão de edição corretamente:**
- Manter no canto superior direito, mas garantir que não sobreponha a imagem de forma estranha

---

### Arquivo a ser modificado

| Arquivo | Alteração |
|---------|-----------|
| `src/components/ServiceCard.tsx` | Ajustar classes CSS para imagem e container |

---

### Antes vs Depois

**Antes:**
- Imagem: `h-32 w-32` sem controle de overflow
- Card: Sem `overflow-hidden`

**Depois:**
- Imagem: `h-24 w-24` com `object-cover` e borda arredondada
- Card: Com `overflow-hidden` para conter a imagem
- Melhor proporção entre imagem, texto e espaçamento

---

### Código Esperado

A alteração principal será no container da imagem:

```text
// Antes
<div className="rounded-xl overflow-hidden h-32 w-32">
  <img src={imageData} className="w-full h-full object-cover" />
</div>

// Depois  
<div className="rounded-2xl overflow-hidden h-24 w-24 mx-auto border-2 border-border">
  <img src={imageData} className="w-full h-full object-cover" />
</div>
```

E no card principal, adicionar `overflow-hidden` ao button.

