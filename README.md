# Travel Santur

Landing page premium e orientada a conversão para a **Travel Santur**, agência de turismo
especialista em Buenos Aires, com pacotes para Argentina, Brasil e destinos internacionais.

Construído com React + Vite + Tailwind CSS v4. Todo o conteúdo está em uma única página,
com botões de WhatsApp em praticamente todas as seções e um formulário de orçamento que
envia a mensagem preenchida direto para o WhatsApp da agência.

## Rodando localmente

```bash
npm install
npm run dev
```

## Configuração antes de publicar

Antes de colocar o site no ar, atualize os dados reais da agência em `src/js/site.js`:

- `WHATSAPP_NUMBER` — número de WhatsApp com código do país e DDD, sem espaços ou símbolos
- `CONTACT_EMAIL`, `INSTAGRAM_URL`, `FACEBOOK_URL`
- `ADDRESS`, `BUSINESS_HOURS`, `MAP_EMBED_SRC` (link de incorporação do Google Maps)

Os cards de destinos usam blocos ilustrados em gradiente como placeholder — troque por fotos
reais em `src/componentes/layout/PlaceholderImage.jsx` ou substitua diretamente nos componentes de
cada seção quando as imagens estiverem disponíveis.

Também há placeholders comentados no `index.html` para Google Analytics, Google Tag Manager
e Meta Pixel — basta preencher os IDs reais.

## Build de produção

```bash
npm run build
```

## Estrutura de pastas

```
├── index.html               entrada do site (Vite)
├── sobre.html, contato.html marcadores (hoje sobre e contato são seções da página inicial)
├── public/                  vai ao ar com o mesmo caminho
│   ├── assets/img/logos/    logo.png
│   ├── assets/img/banners/
│   ├── assets/img/destinos/
│   ├── assets/icons/
│   └── politica-*.html, exclusao-de-dados.html (endereços cadastrados na Meta, não mover)
└── src/
    ├── main.jsx, App.jsx
    ├── css/global.css       estilos globais e tema
    ├── js/                  dados do site/WhatsApp, produto, pagamento e hooks/
    ├── passeios/            página do passeio, carrinho, checkout, minha reserva
    └── componentes/
        ├── layout/          header, footer, WhatsApp e peças reutilizadas
        └── secoes/          seções da página inicial
```
