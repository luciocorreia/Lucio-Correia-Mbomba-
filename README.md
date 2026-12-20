# Portfólio — Lúcio Correia Mbomba

Portfólio online de Lúcio Correia Mbomba: Engenharia de Sistemas Eléctricos e Telecomunicações (Electrónica e Telecomunicações), com projectos de robótica e hardware, estágio de campo em redes móveis e experiência em ensino.

- `index.html` — página do portfólio (ficheiro único)
- `qrcode-portfolio.png` — QR code que abre o portfólio online

Ligação online: https://luciocorreia.github.io/Lucio-Correia-Mbomba-/

## Segurança

A página é estática, não carrega scripts nem recursos de terceiros e define uma Content Security Policy restritiva no HTML. Para proteger a publicação, mantenha a autenticação de dois fatores ativa na conta GitHub, limite o acesso de escrita ao repositório e confirme que **Enforce HTTPS** está ativo em **Settings → Pages**.

## Segurança

- Política de segurança de conteúdo (CSP) no `index.html`: sem scripts nem estilos inline, apenas ficheiros do próprio site e as fontes do Google Fonts.
- `Referrer-Policy` sem envio de origem, ligações externas com `noopener noreferrer`, formulários e ligações a outros domínios desativados.
- Contactos (telefone, WhatsApp e e-mail) montados no navegador a partir de dados codificados, para dificultar a recolha por robôs.
- A página esconde-se se for aberta dentro de um iframe de outro site.
- Sem dependências, sem cookies e sem recolha de dados.
