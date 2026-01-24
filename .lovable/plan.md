
## Plano: Corrigir Exibição das Opções na Tela de Confirmação

### Problema Identificado

A tela de confirmação não está exibindo as opções escolhidas pelo usuário. Analisando o código, identifiquei potenciais causas:

1. **Estrutura do localStorage desatualizada**: Se o usuário tinha dados salvos antes da adição do campo `fadeType`, o objeto `haircutDetails` pode estar incompleto
2. **Verificação condicional muito restritiva**: A condição `selection.haircutStyle && hasHaircut` pode estar falhando

### Solução

Adicionar validação e merge seguro dos dados do localStorage para garantir que todos os campos obrigatórios existam, e adicionar logs de debug para identificar o estado real.

---

### Alterações Necessárias

| Arquivo | Alteração |
|---------|-----------|
| `src/contexts/SelectionContext.tsx` | Adicionar função de validação/merge para garantir estrutura correta ao carregar do localStorage |
| `src/pages/Confirmation.tsx` | Adicionar fallback e mensagem quando não há seleções |

---

### Detalhes Técnicos

**1. SelectionContext.tsx - Validar dados do localStorage (linhas 28-39)**

Ao carregar do localStorage, fazer merge com `initialSelection` para garantir que todos os campos existam:

```text
const [selection, setSelection] = useState<Selection>(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Merge com initialSelection para garantir estrutura completa
      return {
        ...initialSelection,
        ...parsed,
        haircutDetails: {
          ...initialSelection.haircutDetails,
          ...parsed.haircutDetails,
        },
        beardDetails: {
          ...initialSelection.beardDetails,
          ...parsed.beardDetails,
        },
      };
    }
  } catch (e) {
    console.error('Erro ao recuperar seleção:', e);
  }
  return initialSelection;
});
```

**2. Confirmation.tsx - Adicionar mensagem quando não há seleções**

Adicionar uma mensagem informativa quando o usuário chega na confirmação sem ter feito seleções:

```text
{!hasHaircut && !hasBeard && (
  <div className="text-center p-8">
    <p className="text-muted-foreground">
      Nenhuma seleção encontrada. 
      <br />
      Por favor, volte e escolha seu corte.
    </p>
  </div>
)}
```

---

### Resultado Esperado

1. Dados antigos do localStorage serão corrigidos automaticamente com a estrutura completa
2. Se por algum motivo não houver seleções, o usuário verá uma mensagem clara
3. As opções escolhidas (estilo, método, altura, tipo de degradê, etc.) aparecerão corretamente no resumo
