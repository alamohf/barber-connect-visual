

## Plano: Igualar Layout dos Cards de Tipo de Degradê aos Cards de Altura da Máquina

### Problema Identificado

Os cards de "Tipo de Degradê" estão usando um layout diferente:
- **Atualmente**: `ServiceCard` dentro de um grid customizado `grid-cols-1 sm:grid-cols-3`
- **Esperado**: Mesmo layout dos cards de "Altura da Máquina" que usam o grid padrão do `OptionSection` (`grid-cols-2 sm:grid-cols-3 gap-3`)

---

### Solução

Modificar o código para que os cards de fade sigam exatamente o mesmo padrão visual dos outros cards, removendo o grid customizado e usando diretamente o `OptionSection` com os `ServiceCard` dentro.

---

### Alterações

| Arquivo | Alteração |
|---------|-----------|
| `src/pages/HaircutDetails.tsx` | Remover o `<div>` com grid customizado e colocar os `ServiceCard` diretamente dentro do `OptionSection` |
| `src/components/ServiceCard.tsx` | Ajustar as classes para que o card tenha o mesmo tamanho visual do `OptionButton` (usando classes similares a `.selection-button`) |

---

### Detalhes Técnicos

**1. HaircutDetails.tsx - Linha 111-131:**

```text
// ANTES (com div customizado)
<OptionSection title="Tipo de Degradê">
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    {fadeTypes.map(fade => (
      <ServiceCard ... />
    ))}
  </div>
</OptionSection>

// DEPOIS (sem div, direto no OptionSection)
<OptionSection title="Tipo de Degradê">
  {fadeTypes.map(fade => (
    <ServiceCard ... />
  ))}
</OptionSection>
```

**2. ServiceCard.tsx - Ajustar tamanhos:**

O `ServiceCard` precisa se comportar como um `selection-button` quando usado nos detalhes, mas ainda ser grande quando usado na tela inicial. Vamos:
- Adicionar uma prop `compact` para usar o estilo menor (como `selection-button`)
- Quando `compact=true`, usar `p-6` ao invés de `p-8`, e ajustar tamanho da imagem

---

### Resultado Esperado

Os cards de "High Fade", "Mid Fade" e "Low Fade" terão exatamente o mesmo tamanho e espaçamento dos cards de "Altura da Máquina", mantendo a consistência visual em toda a tela.

