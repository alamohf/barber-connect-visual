

## Plano: Adicionar Imagem do Corte na Tela de Confirmação

### Objetivo

Exibir a(s) imagem(ns) do corte/barba escolhido(s) logo abaixo da pergunta "Este é o corte desejado?" para dar ao usuário uma confirmação visual clara antes de finalizar.

---

### Estrutura Atual

A tela de confirmação tem:
1. Ícone de check verde
2. Título: "Este é o corte desejado?"
3. Subtítulo: "Revise as opções antes de confirmar"
4. Lista de detalhes do corte

Os estilos salvos em `selection.haircutStyle` e `selection.beardStyle` podem conter:
- `imageData`: imagem customizada em Base64
- `icon`: ícone Lucide (fallback quando não há imagem)

---

### Alterações

| Arquivo | Alteração |
|---------|-----------|
| `src/pages/Confirmation.tsx` | Adicionar seção de preview das imagens entre a pergunta e os detalhes |

---

### Implementação

**Adicionar após linha 64 (depois do subtítulo):**

```text
{/* Preview das imagens */}
<div className="flex justify-center gap-4 mt-6">
  {hasHaircut && selection.haircutStyle && (
    <div className="text-center">
      <div className="w-28 h-28 rounded-2xl border-2 border-primary overflow-hidden bg-muted mx-auto">
        {selection.haircutStyle.imageData ? (
          <img 
            src={selection.haircutStyle.imageData} 
            alt={selection.haircutStyle.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <DynamicIcon name={selection.haircutStyle.icon} className="h-10 w-10 text-muted-foreground" />
          </div>
        )}
      </div>
      <p className="text-sm font-medium mt-2">{selection.haircutStyle.name}</p>
    </div>
  )}
  
  {hasBeard && selection.beardStyle && (
    <div className="text-center">
      <div className="w-28 h-28 rounded-2xl border-2 border-primary overflow-hidden bg-muted mx-auto">
        {selection.beardStyle.imageData ? (
          <img 
            src={selection.beardStyle.imageData} 
            alt={selection.beardStyle.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <DynamicIcon name={selection.beardStyle.icon} className="h-10 w-10 text-muted-foreground" />
          </div>
        )}
      </div>
      <p className="text-sm font-medium mt-2">{selection.beardStyle.name}</p>
    </div>
  )}
</div>
```

---

### Importação Necessária

Adicionar import do `DynamicIcon`:
```text
import { DynamicIcon } from '@/components/DynamicIcon';
```

---

### Resultado Visual

```text
┌─────────────────────────────────────┐
│           ✓ (ícone verde)           │
│                                     │
│    Este é o corte desejado?         │
│   Revise as opções antes de...      │
│                                     │
│  ┌──────────┐    ┌──────────┐       │
│  │  [FOTO]  │    │  [FOTO]  │       │
│  │  Cabelo  │    │  Barba   │       │
│  └──────────┘    └──────────┘       │
│     Degradê        Cavanhaque       │
│                                     │
│  ─────────────────────────────────  │
│  CABELO                             │
│  • Estilo: Degradê                  │
│  • Método: Máquina                  │
│  ...                                │
└─────────────────────────────────────┘
```

---

### Comportamentos

1. **Com imagem customizada**: Exibe a foto que o usuário escolheu/fez upload
2. **Sem imagem**: Exibe o ícone do estilo como fallback
3. **Apenas cabelo**: Mostra só a imagem do cabelo (centralizada)
4. **Apenas barba**: Mostra só a imagem da barba (centralizada)
5. **Cabelo + barba**: Mostra ambas as imagens lado a lado

