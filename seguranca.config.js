/**
 * Cabeçalhos de segurança do site — fonte única.
 * Usados pelo `vite preview` (npm start) e gravados em dist/.htaccess no build
 * (servidores Apache/LiteSpeed da Hostinger).
 *
 * Content-Security-Policy (CSP): o navegador só executa scripts e só se conecta
 * aos domínios listados aqui. Se alguém injetar um script malicioso (malware,
 * extensão, link adulterado), ele é bloqueado.
 *
 * ⚠️ Ao ativar Google Analytics / Tag Manager / Meta Pixel (index.html),
 *    acrescente os domínios deles em script-src, img-src e connect-src.
 */
export function cabecalhosSeguranca({ catalogoApiUrl }) {
  const catalogo = new URL(catalogoApiUrl).origin

  const csp = {
    'default-src': ["'self'"],
    'script-src': [
      "'self'",
      // Google Maps / Places (avaliações)
      'https://*.googleapis.com', 'https://*.gstatic.com', 'https://*.google.com',
      // Login com Facebook
      'https://connect.facebook.net',
      'blob:',
    ],
    'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
    'font-src': ["'self'", 'https://fonts.gstatic.com', 'data:'],
    // Fotos do catálogo podem vir de qualquer site https (R2, CDN etc.)
    'img-src': ["'self'", 'data:', 'blob:', 'https:'],
    'connect-src': [
      "'self'", catalogo,
      'https://*.googleapis.com', 'https://*.google.com', 'https://*.gstatic.com',
      'https://*.facebook.com', 'https://connect.facebook.net',
    ],
    // Mapa do rodapé (Google Maps embed), janela de login do Facebook e vídeos do YouTube
    // na página do produto (versão sem cookies de rastreamento)
    'frame-src': ['https://www.google.com', 'https://*.google.com', 'https://*.facebook.com', 'https://www.youtube-nocookie.com'],
    'worker-src': ["'self'", 'blob:'],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'self'"],
    'upgrade-insecure-requests': [],
  }

  return {
    'Content-Security-Policy': Object.entries(csp)
      .map(([k, v]) => [k, ...v].join(' '))
      .join('; '),
    // Força HTTPS por 1 ano nos navegadores que já visitaram o site
    'Strict-Transport-Security': 'max-age=31536000',
    // Impede que o site seja embutido em iframes de terceiros (clickjacking)
    'X-Frame-Options': 'SAMEORIGIN',
    // Impede o navegador de "adivinhar" o tipo de arquivo
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
    'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
  }
}

export function gerarHtaccess(cabecalhos) {
  const headers = Object.entries(cabecalhos)
    .map(([k, v]) => `  Header always set ${k} "${v.replace(/"/g, '\\"')}"`)
    .join('\n')

  return `# Gerado automaticamente no build (seguranca.config.js) — não edite à mão.
Options -Indexes

<IfModule mod_headers.c>
${headers}
  Header unset X-Powered-By
</IfModule>

# Bloqueia arquivos ocultos e sensíveis (.env, .git, backups, mapas de código)
<FilesMatch "(^\\.|\\.(env|git|bak|old|orig|sql|log|map|zip|ini|lock)$|package(-lock)?\\.json$)">
  Require all denied
</FilesMatch>
RedirectMatch 404 /\\.(?!well-known)

# Cache longo para arquivos com hash (assets/), curto para o HTML
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
</IfModule>
<IfModule mod_headers.c>
  <FilesMatch "\\.(js|css|woff2?|png|jpe?g|webp|svg)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>

# SPA: rotas desconhecidas voltam para o index.html
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>
`
}
