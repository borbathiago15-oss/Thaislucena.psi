# Site Thaís Lucena — Psicóloga Clínica
### Atualização de agosto/2026

---

## 1. Como editar contato e identidade

Tudo que muda com frequência está em **um único arquivo**: `tl-config.js`.

```js
telefone:     "(81) 97310-9119",   // exibido no site
telefoneLink: "+5581973109119",    // usado no link de ligação
whatsapp:     "5581973109119",     // usado no link wa.me
email:        "thaislucena.psi@gmail.com",
instagram:    "thaislucena.psi",
```

Alterou aqui → muda no menu, no rodapé, no botão flutuante, no formulário
de contato e na triagem. Não é preciso mexer em nenhuma página.

## 2. Depoimentos

Arquivo `tl-depoimentos.js`.

**Hoje:** a seção aparece na Home com três textos de exemplo, já no layout
final, sem nomes, com a nota discreta "Textos de exemplo" abaixo do carrossel.

**Quando receber os depoimentos reais:**

```js
window.TL_DEPOIMENTOS_DEMO = false;          // desliga os exemplos

window.TL_DEPOIMENTOS = [                    // coloque os reais aqui
  { texto: 'Depoimento na íntegra.' },
  { texto: 'Outro depoimento.' }
];
```

A seção **não exibe nomes** — apenas o texto do depoimento.

O selo de exemplo some sozinho e a seção passa a exibir os reais. Se a lista
ficar vazia e `TL_DEPOIMENTOS_DEMO` for `false`, a seção simplesmente não
aparece — nada quebra.

**Antes de publicar um depoimento real:**

- Tenha autorização por escrito da pessoa atendida.
- Publique apenas o texto, sem nome nem qualquer dado que permita
  identificar a pessoa atendida.
- Não publique depoimento que prometa cura, garanta resultado ou compare a
  Thaís com outros profissionais. O Código de Ética Profissional do Psicólogo
  (Resolução CFP nº 010/2005, Art. 20) veda previsão taxativa de resultados
  e divulgação sensacionalista.

## 3. Estrutura de páginas

| Arquivo | Página |
|---|---|
| `index.html` / `Inicio.dc.html` | Home |
| `Sobre.dc.html` | Sobre Thaís |
| `Atuacao.dc.html` | Atuação — temas acolhidos |
| `Atendimento.dc.html` | Atendimento online e presencial |
| `ComoFunciona.dc.html` | Como funciona |
| `FAQ.dc.html` | Perguntas frequentes |
| `Conteudos.dc.html` | Lista de conteúdos |
| `Artigo.dc.html?a=SLUG` | Artigo individual |
| `Triagem.dc.html` | Questionário de pré-atendimento |
| `Contato.dc.html` | Contato |
| `PoliticaPrivacidade.dc.html` | Política de Privacidade |
| `Nav.dc.html` / `Footer.dc.html` | Componentes de menu e rodapé |
| `TerapiaOnline.dc.html` | Redirecionamento → Atendimento |

**Artigos disponíveis** (`Artigo.dc.html?a=`):
`ansiedade` · `primeira-sessao` · `autoconhecimento` · `saude-emocional`

Para editar um artigo ou criar outro, abra `Artigo.dc.html` e edite o objeto
`artigos` no script no final do arquivo. Depois, cadastre-o também na lista
`todos` de `Conteudos.dc.html`.

## 4. Design System

Definido em `tl-theme.css` (variáveis CSS no topo do arquivo).

| Cor | HEX | Uso |
|---|---|---|
| Areia Suave | `#F2E7DF` | fundo principal |
| Areia 2 | `#EDE0D4` | fundo do rodapé |
| Taupe | `#C8B8A6` | bordas e divisores |
| Rosé Queimado | `#C89483` | detalhes e numerais |
| Terracota | `#B76F59` | CTA, links, destaques |
| Terracota escura | `#98553F` | hover do CTA |
| Verde Acinzentado | `#7B8278` | seções especiais |
| Grafite | `#383838` | textos e títulos |
| Texto secundário | `#6B665F` | apoio |
| Bordas | `#D8CCC0` | linhas |

Tipografia: **Playfair Display** (títulos) e **Montserrat** (texto e interface),
servidas localmente em `assets/fonts/` — sem requisições ao Google.


## 4-B. Salvar contato (vCard)

O botão "Salvar contato" na página de Contato e no rodapé baixa o arquivo
`contato-thais-lucena.vcf`, que já vem com:

- Nome, título profissional e CRP
- Telefone/WhatsApp e e-mail
- Instagram, cidade e link direto do WhatsApp
- **Foto do contato** embutida (`assets/contato-thais-lucena.jpg`, 1024×1024)

Para trocar a foto ou os dados, edite o arquivo `.vcf` ou peça a regeração.
Importante: aplicativos de contato recortam a foto em círculo ou quadrado —
por isso a imagem é quadrada, com o rosto centralizado. Um cartão em formato
horizontal ficaria cortado.

## 5. Logo

- `assets/tl-logo-principal.png` — logo completa (rodapé)
- `assets/tl-logo-icone.png` — monograma (menu, mobile)
- `assets/tl-icon-*.png` e `favicon.ico` — ícones de navegador e app

Os arquivos foram apenas recortados (remoção de margem transparente) e
redimensionados. Cores, proporções e desenho permanecem exatamente como
fornecidos.


## 6-B. Fotos — de onde veio cada imagem

Os arquivos em `assets/` já indicam onde são usados:

| Arquivo no site | Onde aparece | Original |
|---|---|---|
| `foto-01-capa-home.webp` | Capa da home (desktop) | `01 - CAPA DA HOME` |
| `foto-01-capa-home-mobile.webp` | Capa da home (celular) | `01 - CAPA DA HOME` |
| `foto-02-sobre-thais.webp` | Bloco "Sobre Thaís" na home · card de Psicoterapia | `02 - SOBRE THAIS` |
| `foto-03-atendimento-online.webp` | Página Atendimento · card de Saúde emocional | `03 - ATENDIMENTO ONLINE` |
| `foto-04-vamos-conversar.webp` | CTA final da home · card de Autoconhecimento | `04 - VAMOS CONVERSAR` |
| `foto-05-formacao.webp` | Topo da página Sobre | `05 - FORMACAO` |
| `foto-06-acolhimento.webp` | Seção Abordagem · capa do artigo de Ansiedade | `06 - ACOLHIMENTO` |
| `assets/contato-thais-lucena.jpg` | Foto do contato no vCard | `07 - CARTAO DE CONTATO` |

Os originais estão em `Novas Fotos Thais/`, com o mesmo número do arquivo do site.

**Para trocar uma foto:** substitua o arquivo `.webp` em `assets/` mantendo o
mesmo nome e a mesma proporção (capa 16:10, retratos 4:5, atendimento 3:2,
acolhimento 1:1). Nenhum código precisa mudar.

**Tratamento aplicado:** brilho +3%, contraste −2%, saturação −4% e leve
aquecimento (canal vermelho +1,8%, azul −1%) — conforme o item 19 do briefing.

## 6. Publicação

O site é estático. Basta subir a pasta inteira para qualquer hospedagem
(Hostinger, Netlify, Vercel, cPanel). Não há banco de dados nem back-end.

As bibliotecas React estão em `vendor/` para funcionar sem depender de CDN
externo. Para voltar a usar CDN, defina antes do `support.js`:

```html
<script>window.TL_VENDOR = "https://unpkg.com/";</script>
```

## 7. Pendências

- [ ] Substituir as imagens por **fotografias reais da Thaís** (as atuais são
      geradas por IA e servem de layout). Trocar os arquivos em `assets/`
      mantendo os mesmos nomes `.webp`.
- [ ] Definir e informar o endereço do consultório presencial, se for exibido.
- [ ] Cadastro individual no **e-Psi** (CRP) para atendimento online —
      exigência da Resolução CFP nº 11/2018.
- [ ] Criar o perfil no Google Empresas para busca local.
