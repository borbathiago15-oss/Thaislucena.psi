# Site — Thaís Lucena, Psicóloga Clínica

Site institucional de **thaislucenapsi.com.br**. CRP 02/34594.

## Como o site é feito

Site estático, sem back-end, sem banco de dados. As páginas usam um runtime
próprio carregado por `support.js` (tags `<x-dc>`, `<dc-import>`, `<sc-for>`,
`<sc-if>` e marcações `{{ }}`), com React empacotado em `vendor/`.

| Arquivo / pasta | Para que serve |
|---|---|
| `index.html` | Página inicial |
| `*.dc.html` | Demais páginas e os componentes `Nav` e `Footer` |
| `tl-config.js` | **Telefone, e-mail, CRP, horários.** Mexa aqui para trocar contato |
| `tl-theme.css` | Cores, tipografia e a camada de movimento |
| `tl-motion.js` | Animações de entrada, parallax e barra de progresso |
| `tl-depoimentos.js` | Depoimentos (vazio por padrão — o CFP veda depoimento de paciente) |
| `assets/` | Fotos, fontes e ícones |
| `vendor/` | React e ReactDOM |
| `wrangler.jsonc` | Configuração de publicação na Cloudflare |
| `.assetsignore` | Arquivos que ficam no repositório mas **não** vão para o ar |

## Como publicar

A publicação é automática: **todo push na branch `main` publica o site.**
Quem faz isso é o Cloudflare Workers Builds, ligado ao Worker
`dry-mountain-23cf`, que atende `thaislucenapsi.com.br` e `www`.

```bash
git add -A
git commit -m "descrição da mudança"
git push
```

Em um ou dois minutos o site está no ar. O histórico de publicações fica em
Cloudflare → Workers e Pages → dry-mountain-23cf → Deployments, e o rollback
para qualquer versão anterior é um clique.

## Regras que não podem ser quebradas

Este é o site de uma psicóloga. O Código de Ética Profissional do Psicólogo
vale para tudo que estiver publicado aqui:

- Toda comunicação precisa trazer nome, a palavra **psicóloga** e o **CRP** (Art. 20a, 53)
- **Proibido:** preço, desconto ou promoção (Art. 20d)
- **Proibido:** previsão taxativa de resultado (Art. 20e)
- **Proibido:** depoimento de pessoa atendida (Art. 9º)
- **Proibido:** conteúdo sensacionalista (Art. 20h)

Na dúvida sobre um texto, consulte o CRP-02 antes de publicar.

## Privacidade

A triagem e o formulário de contato **não armazenam respostas** — tudo acontece
no navegador e vira uma mensagem de WhatsApp que a própria pessoa envia.
Se um dia forem instaladas tags de analytics ou de anúncios, isso deixa de ser
verdade: será preciso banner de consentimento e reescrita da Política de
Privacidade no mesmo deploy.

## Nunca commitar

Token, senha, chave de API, dado de paciente. O `.gitignore` cobre backups e
arquivos `.zip`, mas não adivinha credencial.
