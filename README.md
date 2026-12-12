# Comer e Amar Tapas — website

Proposta de website para o restaurante Comer e Amar Tapas (Paredes).
HTML, CSS e JavaScript simples, sem dependências nem passo de compilação.

## Estrutura
```
index.html          conteúdo e estrutura da página
css/styles.css      estilos (cores e tema nas variáveis em :root)
js/main.js          comportamento (slideshow, carta, galeria, horário, avaliações)
assets/img/         fotografias dos pratos
assets/logo.png     logótipo (usado como máscara, ganha a cor do tema)
assets/favicon.png  ícone do separador
```

## Testar no computador
Não abra o `index.html` com duplo clique: o navegador bloqueia o logótipo (máscara CSS) em `file://`.
Na pasta do projeto, correr `python3 -m http.server 8000` e abrir http://localhost:8000
(ou usar a extensão Live Server do VS Code).

## Ver online com GitHub Pages
Settings → Pages → Deploy from a branch → `main` e `/ (root)`.
O site fica em `https://<utilizador>.github.io/<repositorio>/`.

## Onde editar
- Avaliações do Google: constante `REVIEWS` em `js/main.js` (a secção só mostra dados reais).
- WhatsApp: constante `WHATSAPP` em `js/main.js` (ex.: `'351910360108'`).
- Preços: cada prato da carta aceita `<span class="dots"></span><span class="pr">0,00 €</span>`.
- Fotografias: substituir os ficheiros em `assets/img/` (manter os nomes ou atualizar o `index.html`).

## Antes de ir para produção
- Cookies: o mapa só carrega automaticamente depois de o visitante aceitar (escolha guardada no navegador). Rever o texto e a política de privacidade com o restaurante.
- As fontes do Google carregam antes do consentimento: alojá-las localmente.
- Acrescentar `og:image` e `og:url`.
- Converter as fotografias para WebP e criar tamanhos responsivos.
- Alojar as fontes localmente (privacidade).
- Substituir a foto do «Sobre nós» por uma do interior do restaurante.
