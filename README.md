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

Antes de colocar o site no ar, atualize os dados reais da agência em `src/data/site.js`:

- `WHATSAPP_NUMBER` — número de WhatsApp com código do país e DDD, sem espaços ou símbolos
- `CONTACT_EMAIL`, `INSTAGRAM_URL`, `FACEBOOK_URL`
- `ADDRESS`, `BUSINESS_HOURS`, `MAP_EMBED_SRC` (link de incorporação do Google Maps)

Os cards de destinos usam blocos ilustrados em gradiente como placeholder — troque por fotos
reais em `src/components/PlaceholderImage.jsx` ou substitua diretamente nos componentes de
cada seção quando as imagens estiverem disponíveis.

Também há placeholders comentados no `index.html` para Google Analytics, Google Tag Manager
e Meta Pixel — basta preencher os IDs reais.

## Build de produção

```bash
npm run build
```
