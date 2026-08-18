# Site Kargus Equipamentos

Landing page estática (HTML + CSS + JS puro). Não precisa de Node, build nem banco.
Abre direto no navegador e sobe em qualquer hospedagem.

```
site/
├── index.html              → todo o conteúdo e as ilustrações (SVG)
├── assets/css/styles.css   → estilos
├── assets/js/main.js       → contato, menu, filtro, FAQ, animações
└── README.md
```

---

## 1. ANTES DE PUBLICAR — trocar os dados de contato

Tudo está num único bloco no topo de `assets/js/main.js`:

```js
const CONFIG = {
  whatsapp: '5562000000000',      // 55 + DDD + número, só dígitos
  phoneDisplay: '(62) 0000-0000', // como aparece na tela
  phoneHref: '+556200000000',     // usado no link de ligar
  email: 'contato@kargusequipamentos.com.br',
  address: 'Goiânia — GO · atendimento em até 80 km',
};
```

Trocou ali, mudou em **todos** os botões do site (são 18 pontos de WhatsApp,
cada um com uma mensagem pré-preenchida diferente conforme o equipamento).

### Ainda precisam ser conferidos/preenchidos
- Número real do WhatsApp comercial (hoje está `(62) 0000-0000`).
- E-mail real.
- Endereço completo, se a Kargus quiser mostrar (hoje só "Goiânia — GO").
- Horário de atendimento — está `Seg a Sex 8h–18h · Sáb 8h–12h` em dois lugares
  no `index.html` (barra do topo e rodapé). Ajuste se for diferente.
- Redes sociais e CNPJ, se quiser no rodapé.
- **Garantia**: o texto do FAQ diz que o prazo varia por modelo e é passado na
  proposta. Se existir um prazo padrão (ex.: 12 meses), vale colocar explícito.

---

## 2. Alterar preços e produtos

Cada produto aparece em **três** lugares do `index.html`:

1. Card na seção `#equipamentos` (preço, specs, mensagem do WhatsApp)
2. Linha da tabela em `#comparativo`
3. Bloco `application/ld+json` no final do arquivo (dados para o Google)

Buscar pelo preço (ex.: `87.900`) acha os três de uma vez.

---

## 3. Trocar as ilustrações por fotos reais

As máquinas são desenhos vetoriais feitos à mão, dentro do próprio `index.html`
(bloco de `<symbol>` logo no começo do `<body>`). É o que mantém o site leve e
sem foto de banco de imagem com empilhadeira de outra marca.

Para usar foto real, no card do produto troque:

```html
<svg viewBox="0 0 400 260"><use href="#eq-diesel"/></svg>
```
por
```html
<img src="assets/img/empilhadeira-diesel.jpg" alt="Empilhadeira Diesel 2,5T">
```

Use fotos em proporção **16:10** (ex.: 1200×750 px) para não quebrar o card.

---

## 4. Publicar

**Opção rápida (grátis):** arraste a pasta `site/` inteira no
[app.netlify.com/drop](https://app.netlify.com/drop) ou use o Vercel. Sai no ar
em segundos com HTTPS.

**Hospedagem tradicional:** suba o conteúdo da pasta `site/` na raiz
(`public_html/`) via FTP. Não precisa configurar nada no servidor.

Depois de publicar, atualize a URL real em duas linhas do `index.html`:
`<link rel="canonical">` e `<meta property="og:url">`.

**Para testar local:** basta dar duplo clique no `index.html`. Se quiser servir
por HTTP:

```bash
cd site && python3 -m http.server 8000
```

---

## 5. Rastreamento (Meta Ads / Google)

O site foi montado para campanha de tráfego com conversão no WhatsApp.
Cole os scripts logo antes do `</head>` no `index.html`:

- **Pixel da Meta** — os cliques nos botões já podem ser lidos como evento
  `Contact`, porque todo botão de WhatsApp tem o atributo `data-wa`.
- **Google Tag / GA4** — mesmo lugar.

Exemplo de disparo de evento em qualquer botão de WhatsApp (adicione no final
de `main.js`):

```js
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.addEventListener('click', () => {
    if (window.fbq) fbq('track', 'Contact');
    if (window.gtag) gtag('event', 'click_whatsapp');
  });
});
```

---

## 6. O que já está pronto

- Responsivo (testado em 375 px e desktop), menu mobile, sem rolagem lateral
- Filtro de equipamentos por tipo, tabela comparativa, FAQ em acordeão
- Botão flutuante de WhatsApp que aparece depois do primeiro scroll
- Cada CTA abre o WhatsApp com uma mensagem diferente, já dizendo qual
  equipamento o cliente estava vendo — o vendedor recebe o lead qualificado
- SEO: title, description, Open Graph, dados estruturados de loja e produtos
- Acessibilidade: foco visível, `aria-expanded` no menu e no FAQ,
  respeita `prefers-reduced-motion`
