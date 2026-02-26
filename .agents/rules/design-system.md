---
trigger: always_on
---

---

# Design System — Tokens Semânticos

Este documento define um Design System completo e implementável para o app, usando **exclusivamente** os tokens semânticos fornecidos (cores, espaçamento, tipografia, radius e sombras).

> Regra de ouro: no código e no design, use sempre tokens (ex.: `text-primary`, `space-4`). Valores reais (hex/px) aparecem apenas na seção “Paleta de cores (valores reais → tokens)” e nas próprias definições de escala (ex.: `space-4: 16px`).

---

## Visão geral do app

* Abordagem: mobile-first, com layout em coluna única no mobile e expansão progressiva para tablet/desktop.
* Estrutura visual: `surface-page` como base, conteúdo agrupado em `surface-card`, e hierarquia de texto usando `text-primary`/`text-secondary`.
* Interação e acessibilidade: todo elemento interativo deve ter estados `Default`, `Hover`, `Active/Pressed`, `Focus` e `Disabled`.

---

## Paleta de cores (valores reais → tokens)

Abaixo está o mapeamento de valores reais para cada token de cor. Na implementação, referencie **somente os tokens**.

### Texto

| Token | Valor | Uso |
| --- | --- | --- |
| `text-primary` | `#064E3B` | Títulos, texto importante, corpo principal (verde muito escuro/quase preto) |
| `text-secondary` | `#475569` | Texto de apoio, descrições, legendas |
| `text-muted` | `#94A3B8` | Placeholders, hints, texto desabilitado |
| `text-on-dark` | `#F8FAFC` | Texto sobre fundos escuros |
| `text-on-brand` | `#FFFFFF` | Texto sobre `action-primary` |

### Superfícies (fundos)

| Token | Valor | Uso |
| --- | --- | --- |
| `surface-page` | `#F8FAFC` | Fundo principal da página |
| `surface-section` | `#F1F5F9` | Fundo alternado por seção |
| `surface-card` | `#FFFFFF` | Cards, inputs, áreas elevadas neutras |
| `surface-subtle` | `#ECFDF5` | Destaques leves, banners sutis (verde bem claro) |
| `surface-elevated` | `#FFFFFF` | Elementos elevados (com sombra) |

### Ações (botões, links)

| Token | Valor | Uso |
| --- | --- | --- |
| `action-primary` | `#059669` | Botões principais, links (verde esmeralda) |
| `action-primary-hover` | `#047857` | Hover do primário |
| `action-primary-active` | `#065F46` | Pressed do primário |
| `action-secondary` | `#E2E8F0` | Botões secundários (fundo) |
| `action-strong` | `#022C22` | CTA forte (verde super escuro) |
| `action-strong-hover` | `#011A14` | Hover do CTA forte |

### Bordas

| Token | Valor | Uso |
| --- | --- | --- |
| `border-default` | `#CBD5E1` | Borda padrão |
| `border-subtle` | `#E2E8F0` | Divisores e bordas suaves |
| `border-focus` | `#059669` | Focus ring (verde esmeralda) |

### Status

| Token | Valor | Uso |
| --- | --- | --- |
| `status-success` | `#16A34A` | Sucesso (verde vibrante de confirmação) |
| `status-warning` | `#F59E0B` | Aviso/atenção |
| `status-error` | `#DC2626` | Erro |

---

## Espaçamento

Use apenas estes valores:

* `space-1`: 4px
* `space-2`: 8px
* `space-3`: 12px
* `space-4`: 16px
* `space-6`: 24px
* `space-8`: 32px
* `space-12`: 48px
* `space-16`: 64px
* `space-20`: 80px

### Padrões recomendados

* Padding lateral da tela (mobile): `space-4`.
* Espaço entre seções (mobile): `space-8`.
* Padding interno de cards: `space-6`.
* Espaço entre label e campo: `space-2`.
* Gap entre ícone e texto: `space-2`.

---

## Tipografia

### Tamanhos

* `text-xs`: 12px
* `text-sm`: 14px
* `text-base`: 16px
* `text-lg`: 18px
* `text-xl`: 20px
* `text-2xl`: 24px
* `text-3xl`: 30px
* `text-4xl`: 36px
* `text-5xl`: 48px

### Pesos

* `font-normal`: 400
* `font-medium`: 500
* `font-semibold`: 600
* `font-bold`: 700

### Hierarquia sugerida

* Título principal de tela: `text-4xl` + `font-semibold` + `text-primary`.
* Título de seção: `text-3xl` + `font-semibold` + `text-primary`.
* Título de card: `text-2xl` + `font-semibold` + `text-primary`.
* Corpo: `text-base` + `font-normal` + `text-secondary`.
* Caption/helper: `text-sm` + `font-normal` + `text-muted`.

---

## Bordas e sombras

### Border radius

* `radius-sm`: 6px
* `radius-md`: 8px
* `radius-lg`: 12px
* `radius-xl`: 16px
* `radius-2xl`: 24px
* `radius-full`: 9999px

### Sombras

Use somente:

* `shadow-sm`
* `shadow-md`
* `shadow-lg`
* `shadow-card`
* `shadow-card-hover`
* `shadow-button-primary`

---

## Componentes documentados

### Botões

> Estados obrigatórios: Default, Hover, Active/Pressed, Focus, Disabled.

#### Primary

**Base**

* Background: `action-primary`
* Texto: `text-on-brand`
* Radius: `radius-md`
* Sombra: `shadow-button-primary`
* Padding: vertical `space-3`, horizontal `space-4`
* Gap ícone-texto (se houver): `space-2`

**Estados**

* Default: bg `action-primary`, texto `text-on-brand`, sombra `shadow-button-primary`
* Hover: bg `action-primary-hover`, texto `text-on-brand`, sombra `shadow-button-primary`
* Active/Pressed: bg `action-primary-active`, texto `text-on-brand`, sombra reduzida (use o próprio token de sombra do componente, sem criar valor novo)
* Focus: ring/outline com `border-focus` (mantém bg do estado atual)
* Disabled: bg `action-primary` com opacidade reduzida; texto `text-on-brand` com opacidade reduzida; cursor not-allowed

#### Secondary

**Base**

* Background: `surface-card`
* Texto: `text-primary`
* Borda: `border-default`
* Radius: `radius-md`
* Padding: vertical `space-3`, horizontal `space-4`

**Estados**

* Default: bg `surface-card`, texto `text-primary`, borda `border-default`
* Hover: bg `surface-subtle`, texto `text-primary`, borda `border-default`
* Active/Pressed: bg `surface-card`, texto `text-primary`, borda `border-default` (pode reduzir sombra se houver)
* Focus: ring/outline com `border-focus`
* Disabled: bg `surface-card` com opacidade reduzida; texto `text-muted`; borda `border-subtle`; cursor not-allowed

#### Strong (CTA)

**Base**

* Background: `action-strong`
* Texto: `text-on-dark`
* Radius: `radius-md`
* Sombra: `shadow-lg`
* Padding: vertical `space-3`, horizontal `space-4`

**Estados**

* Default: bg `action-strong`, texto `text-on-dark`, sombra `shadow-lg`
* Hover: bg `action-strong-hover`, texto `text-on-dark`, sombra `shadow-lg`
* Active/Pressed: bg `action-strong`, texto `text-on-dark`, sombra reduzida
* Focus: ring/outline com `border-focus`
* Disabled: bg `action-strong` com opacidade reduzida; texto `text-on-dark` com opacidade reduzida; cursor not-allowed

---

### Cards

**Base**

* Background: `surface-card`
* Radius: `radius-xl`
* Shadow: `shadow-card`
* Padding: `space-6`

**Estados**

* Default: `shadow-card`
* Hover (card clicável): `shadow-card-hover`
* Active/Pressed (card clicável): reduzir elevação usando o mesmo token de sombra do componente (sem valores novos)
* Focus (card focável): ring/outline com `border-focus`
* Disabled: reduzir opacidade; texto tende a `text-muted`; sem interação

---

### Inputs

**Base**

* Background: `surface-card`
* Border: `border-default`
* Radius: `radius-sm`
* Padding: vertical `space-3`, horizontal `space-4`

**Texto**

* Label: `text-sm` + `font-medium` + `text-secondary`
* Value: `text-base` + `font-normal` + `text-primary`
* Placeholder: `text-base` + `font-normal` + `text-muted`
* Helper: `text-sm` + `font-normal` + `text-muted`

**Estados**

* Default: bg `surface-card`, borda `border-default`
* Hover: aplicar `shadow-sm` (mantém bg e borda)
* Active/Pressed: manter estilo do estado Focus (quando aplicável)
* Focus: ring/outline com `border-focus`
* Disabled: bg `surface-section`, borda `border-subtle`, texto `text-muted`, cursor not-allowed

**Validação (estado de mensagem/feedback)**

* Sucesso: destaque usando `status-success` (ex.: borda/ícone) e texto de apoio com `text-secondary`
* Aviso: destaque usando `status-warning` (ex.: borda/ícone) e texto de apoio com `text-secondary`
* Erro: destaque usando `status-error` (ex.: borda/ícone) e texto de apoio na cor `status-error`

---

## Exemplos de uso

### Listagem (mobile)

* Tela:
* Fundo: `surface-page`
* Padding lateral: `space-4`
* Espaço vertical entre seções: `space-8`


* Cabeçalho:
* Título: `text-3xl` + `font-semibold` + `text-primary`
* Descrição: `text-base` + `font-normal` + `text-secondary`
* Espaço entre título e descrição: `space-2`


* Cards:
* Background: `surface-card`
* Radius: `radius-xl`
* Sombra: `shadow-card`
* Padding: `space-6`
* Espaço entre cards: `space-4`


* CTA da tela:
* Botão Primary: bg `action-primary`, texto `text-on-brand`, radius `radius-md`, sombra `shadow-button-primary`



### Formulário simples

* Card do formulário:
* Background: `surface-card`
* Radius: `radius-xl`
* Sombra: `shadow-card`
* Padding: `space-6`


* Campo:
* Label: `text-sm` + `font-medium` + `text-secondary`
* Espaço label→input: `space-2`
* Input: bg `surface-card`, borda `border-default`, radius `radius-sm`
* Helper text: `text-sm` + `font-normal` + `text-muted`


* Ações:
* Espaço entre botões: `space-3`
* Botão Primary e Secondary conforme especificação acima



---

## Pendências (precisa de confirmação antes de evoluir)

Alguns itens normalmente presentes em um Design System não têm tokens definidos nesta lista. Para documentar e implementar sem inventar valores, é necessário criar tokens adicionais (ou confirmar regras), por exemplo:

* Opacidades padrão (Disabled, overlays, scrims)
* Espessura de borda (ex.: hairline vs padrão)
* Duração e easing de animações (hover/pressed/transitions)
* Tamanhos de ícones e grid responsivo (breakpoints)

Quando esses tokens forem definidos, dá para expandir com componentes como: modal, dropdown, toast, checkbox, radio, switch, skeleton e tabela.

---

Gostaria que eu criasse as sugestões de valores semânticos para cobrir as **Pendências** citadas no final do documento (como opacidades e animações) para deixarmos o sistema 100% completo?