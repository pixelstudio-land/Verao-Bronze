# Verão Bronze — Milly Melo (`@veraobronzem`)

Landing page mobile-first de **2 blocos de alta conversão** para **Verão Bronze — Milly Melo** (Natal/RN — Rua Doutor Mário Santiago, 533, Rocas), construída na paleta **Laranja Solar VB** (`#EA580C` / `#F67F0B`), **Grafite Profundo** (`#1C1917`) e **Areia / Off-white** (`#FAFAF9`).

## Estrutura

- `index.html` — Página única seguindo estritamente os 2 blocos do briefing, com diferenciais de direção de arte:
  - **Modo Dia ↔ Golden Hour** (`data-theme="day"` / `"sunset"`), alternando paleta e logo `VB` automaticamente sem flash.
  - **Bloco 1:** Barra de marca minimalista, Hero editorial em camadas com retrato da Milly Melo + card flutuante de resultado real + selo solar giratório + tilt 3D sutil, H1/subheadline/micro-prova fiéis ao briefing, barra inline de personalização e CTAs com brilho magnético.
  - **Bloco 2:** Vitrine lookbook assimétrica (`7+5` / `4+4+4`) com **lupa óptica 2.2× ao vivo** no Card 01 + foco spotlight + Lightbox (setas, swipe, zoom `1.85×`), card escuro de serviços com fluxo em 3 passos, faixa de informações rápidas (**Valores**, **Atendimento**, **Localização** com mini-mapa vetorial + botão **Copiar**) e monólito solar final com prévia em tempo real da mensagem.
- `styles.css` — Design system solar-editorial responsivo, contraste WCAG AA/AAA, zero overflow horizontal e suporte a `prefers-reduced-motion`.
- `app.js` — Configuração centralizada (`STUDIO_CONFIG`), captura/persistência de UTMs, sincronização do seletor de mensagem, eventos de conversão (`dataLayer`, Meta Pixel `fbq`, GA4 `gtag`), botão flutuante contextual, cópia de endereço, Lightbox com lupa de zoom e modal inteligente de prévia enquanto o número oficial aguarda confirmação.
- `assets/img/` — Imagens reais otimizadas em WebP (`hero-milly.webp`, `bronze-01` a `bronze-04`, logos limpos `logo-vb-dark.webp` e `logo-vb-clean.webp`), além de `favicon.ico` e `apple-touch-icon.png`.

## Checklist antes de publicar (validação com Milly Melo)

Conforme o briefing, **3 informações** devem ser validadas antes de ir ao ar:

1. **Número oficial de WhatsApp:** preencher `STUDIO_CONFIG.whatsappNumber` no topo de `app.js` (formato E.164, ex.: `'55849XXXXXXXX'`). Enquanto estiver vazio (`''`), clicar nos CTAs abre uma janela elegante com a mensagem pronta para copiar/abrir no WhatsApp sem enviar leads para número fictício.
2. **Horários exatos e orientações de preparo pré-sessão:** se desejar exibir dias/horários fixos ou cuidados pré-sessão no card **Atendimento**, atualizar o parágrafo correspondente em `index.html`.
3. **Fotos adicionais (opcional):** quando Milly enviar fotos de **depilação** e da **fachada/novo endereço nas Rocas**, elas podem entrar no lugar (ou ao lado) do card de serviços (`studio-card`) na grade do Bloco 2.

## Executar localmente

Qualquer servidor estático funciona, por exemplo:

```bash
npx serve .
# ou
python -m http.server 8080
```
