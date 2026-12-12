# Comer e Amar Tapas — website

Proposta de website para o restaurante Comer e Amar Tapas (Paredes).
Ficheiro único (`index.html`), sem dependências nem passo de compilação.

## Ver online com GitHub Pages
1. Repositório → **Settings** → **Pages**.
2. Em **Build and deployment**, escolher **Deploy from a branch**, branch `main` e pasta `/ (root)`.
3. Guardar. Ao fim de 1 a 2 minutos o site fica em `https://<utilizador>.github.io/<repositorio>/`.

## Onde editar
- Avaliações do Google: constante `REVIEWS` no script (a secção só aparece com dados reais).
- WhatsApp: constante `WHATSAPP` (ex.: `'351910360108'`). Só se o restaurante usar este canal.
- Preços: a estrutura da carta já prevê `<span class="dots"></span><span class="pr">0,00 €</span>` em cada prato.
- Fotografias: estão embutidas em `P` (Base64). Em produção, converter para ficheiros WebP e referenciar por caminho.

## Antes de ir para produção
- Acrescentar `og:image` e `og:url`.
- Alojar as fontes localmente (privacidade) e substituir a foto do «Sobre nós» por uma do interior.
