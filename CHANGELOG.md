# Changelog — Travel Santur

Registro de todas as alterações realizadas no site desde a atualização iniciada em agosto de 2026.

## Identidade visual

- **Logo real adicionado**: substituído o ícone genérico de avião por `public/logo.png` (emblema com dançarinos de tango, obelisco e flores) no cabeçalho, rodapé e favicon do navegador (`apple-touch-icon` incluso).
- **Paleta de cores recriada a partir do logo**: trocado o azul-marinho/dourado original por tons extraídos do próprio logo — carvão quente (`ink-*`), rosa empoeirado (`rose-*`) e terracota (`terracotta-*`). Aplicada em todo o site (header, hero, cards, formulário, rodapé) e nas 3 páginas legais, mantendo os mesmos nomes de classe para não quebrar nada.
- Ajuste no cabeçalho: texto "Travel Santur" passou a usar uma cor única (branco sobre fundo escuro, preto sobre fundo branco ao rolar a página), em vez de duas cores misturadas.
- `favicon.svg` antigo (roxo genérico, sem relação com a marca) removido.

## Dados de contato reais

Atualizados em `src/data/site.js` e no JSON-LD de SEO (`index.html`), substituindo os dados fictícios originais:

- WhatsApp: `+55 31 99294-9567`
- Telefone: `+54 (11) 6189-9673`
- E-mail: `infor@travelsantur.com`
- Endereço: `Florida 681, local 25, Buenos Aires, Argentina`
- Horário: Segunda a sexta, 9h às 18h
- Instagram: instagram.com/travelsantur
- Facebook: facebook.com/Travel.Santur
- Mapa do rodapé apontando para o endereço real

## Páginas legais (novas)

Três páginas estáticas criadas em `public/`, com a mesma identidade visual do site, e linkadas no rodapé:

- `politica-privacidade.html` — Política de Privacidade (LGPD/Lei 25.326 Argentina)
- `politica-cancelamento.html` — Política de Cancelamento e Reembolso
- `exclusao-de-dados.html` — Instruções para solicitação de exclusão de dados

## Comportamento dos botões de call-to-action

- Botões **"Montar Minha Viagem"** e **"Solicitar Orçamento"** (seção Buenos Aires Completa) agora levam o cliente até o formulário de orçamento (`#orcamento`) em vez de abrir o WhatsApp direto com mensagem genérica.
- `WhatsAppButton` ganhou suporte a um prop `href` opcional para permitir esse tipo de link interno, reaproveitável em outras seções.

## Avaliações reais do Google (em andamento)

- Criado hook `src/hooks/useGoogleReviews.js` que busca avaliações reais via Google Places API (New).
- Componente `Depoimentos.jsx` atualizado para exibir as avaliações reais quando disponíveis, com **fallback automático** para os depoimentos estáticos caso a API falhe ou não esteja configurada — a seção nunca fica quebrada.
- Chave de API criada no Google Cloud (projeto `TravelSanturServicio`), com Places API (New) habilitada.
- **Pendente**: falta o *Place ID* do negócio (necessário pra puxar as avaliações específicas da Travel Santur) e confirmar que o faturamento do projeto Google Cloud está ativo e vinculado corretamente.

## Publicação do site

- Domínio `travelsantur.com.br` (metadados) vs `travelsantur.com` (domínio real em uso) — usar o `.com`.
- Repositório Git criado isoladamente dentro da pasta do projeto (havia um repositório git acidental na raiz da Área de Trabalho — não foi tocado).
- Código publicado em [github.com/wagnersan1/Travle_Santur](https://github.com/wagnersan1/Travle_Santur).
- Site implantado na Hostinger via **"Implante web app"** (deploy automático a partir do GitHub, preset Vite detectado automaticamente), disponível em `mistyrose-quetzal-280804.hostingersite.com` — **funcionando**.
- **Pendente**: domínio próprio `travelsantur.com` ainda retorna erro **SSL handshake failed (525)** — o registro DNS no Cloudflare aponta para o IP do site antigo (apagado); precisa ser atualizado para o IP/registro correto deste novo app.
- Variável de ambiente `VITE_GOOGLE_PLACES_API_KEY` configurada no painel de deploy da Hostinger.

## Catálogo dinâmico (planilha Google)

- Seções **Passeios, Brasil, Cruzeiros e Internacional** passam a mostrar os itens com status `PUBLISHED` da planilha do catálogo, via API pública do Worker `catalogo-travel-santur` (`/api/publico/destinos`).
- Qual categoria da planilha vai para cada seção é definido em `CATEGORIAS_SECOES` (`src/data/site.js`). Itens de outras categorias aparecem na nova seção **"Pacotes em destaque"** (`#pacotes`).
- **Fallback**: se a API falhar ou a seção não tiver itens publicados, o site mostra o conteúdo fixo de antes.
- Uma única requisição por visita; dados da planilha são validados no navegador (só links `https`, textos com tamanho limitado).

## Segurança

- Cabeçalhos de segurança em `seguranca.config.js` (fonte única): **Content-Security-Policy** (bloqueia scripts de domínios não autorizados), HSTS, proteção contra clickjacking, `nosniff`, `Referrer-Policy` e `Permissions-Policy`.
- Aplicados no `vite preview` (`npm start`) e num `dist/.htaccess` gerado no build (Hostinger/LiteSpeed), que também bloqueia `.env`, `.git`, backups e listagem de pastas.
- Build sem *source maps* públicos; servidor de desenvolvimento só em `localhost`.
- `npm audit fix`: corrigidas 4 vulnerabilidades (vite, postcss, nanoid, source-map-js) — 0 restantes.
- Dependabot (`.github/dependabot.yml`) abre PRs semanais com atualizações de segurança.
- ⚠️ Ao ativar Google Analytics / Tag Manager / Meta Pixel, adicionar os domínios na CSP em `seguranca.config.js`.

## Pendências gerais

- [ ] Restringir a chave do Google Places por domínio (HTTP referrer) e por API no Google Cloud Console
- [ ] Ativar no Cloudflare: "Always Use HTTPS", SSL "Full (strict)", Bot Fight Mode

- [ ] Corrigir DNS no Cloudflare para o novo app Hostinger (resolver erro 525)
- [ ] Confirmar faturamento ativo no Google Cloud e obter o Place ID da Travel Santur
- [ ] Adicionar `VITE_GOOGLE_PLACE_ID` no painel da Hostinger assim que disponível
- [ ] Confirmar se o domínio correto é `.com` ou `.com.br` e ajustar metadados/SEO se necessário
