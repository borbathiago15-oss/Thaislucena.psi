# Como publicar o site — thaislucenapsi.com.br

O site é **100% estático**: HTML, CSS, JavaScript e imagens. Não usa banco de
dados, PHP ou back-end. O site inteiro ocupa **1,8 MB**.

Caminho escolhido: **hospedagem gratuita + domínio na Locaweb**.

---

## Parte 1 — Colocar o site no ar (Netlify)

### 1. Descompactar

Descompacte `Site-Thais-Lucena-PRODUCAO.zip` numa pasta. Confira que o
`index.html` está solto na raiz dessa pasta, e não dentro de outra subpasta.

### 2. Subir

Acesse **https://app.netlify.com/drop** e **arraste a pasta inteira** para a
área indicada. Em poucos segundos o site sai no ar num endereço provisório,
tipo `nome-aleatorio-12345.netlify.app`.

### 3. Criar a conta

O Netlify vai pedir cadastro para manter o site publicado. Crie a conta
gratuita (pode entrar com Google). **Use uma conta que seja sua ou da Thaís** —
é essa conta que vai controlar o site daqui pra frente.

### 4. Renomear o projeto

Site settings → Change site name → `thais-lucena`. O endereço provisório vira
`thais-lucena.netlify.app`. Anote — você vai precisar dele no DNS.

Nesse ponto o site já está no ar e funcionando. Teste tudo antes de mexer no
domínio.

---

## Parte 2 — Apontar o domínio

Há dois caminhos. O **A é mais simples e mais robusto** — use ele, a menos que
a Thaís já tenha e-mail configurado nesse domínio (ela não tem: usa Gmail).

### Caminho A — Delegar o DNS ao Netlify (recomendado)

**No Netlify:** Domain management → Add a domain → digite
`thaislucenapsi.com.br` → escolha **Netlify DNS**. Ele mostra 4 servidores de
nome, algo como:

```
dns1.p01.nsone.net
dns2.p01.nsone.net
dns3.p01.nsone.net
dns4.p01.nsone.net
```

**Na Locaweb:** Central do Cliente → Meus Produtos → Registro de Domínio →
localize `thaislucenapsi.com.br` → **Administrar** → **Alterar servidores DNS**.
Substitua os servidores da Locaweb pelos 4 do Netlify e salve.

Pronto. O Netlify passa a cuidar de tudo: domínio raiz, www e certificado
HTTPS automático.

### Caminho B — Manter o DNS na Locaweb

Se preferir não delegar, na Locaweb vá em Central do Cliente → Meus Produtos →
Registro de Domínio → **Administrar** → **Editar zona DNS** →
**Adicionar entrada**, e crie:

| Tipo | Entrada | Conteúdo |
|---|---|---|
| A | `@` (ou vazio) | `75.2.60.5` |
| CNAME | `www` | `thais-lucena.netlify.app` |

Depois, no Netlify: Domain management → Add a domain → `thaislucenapsi.com.br`
→ escolha a opção de **DNS externo**.

> O Netlify recomenda ALIAS/ANAME para o domínio raiz em vez do registro A,
> mas a Locaweb não oferece esse tipo. O registro A funciona — só não usa o
> roteamento direto do CDN global.

### 5. HTTPS

Depois que o DNS propagar, no Netlify: Domain management → HTTPS →
**Verify DNS configuration** → **Provision certificate**. É gratuito
(Let's Encrypt) e renova sozinho.

**Propagação:** de minutos até 24 horas para domínios `.br`. Enquanto isso o
endereço `.netlify.app` continua funcionando normalmente.

---

## Alternativa: Cloudflare Pages

Se preferir, o pacote também está pronto para o **Cloudflare Pages**
(`_headers` e `_redirects` já inclusos). O processo é equivalente e a rede é
ainda mais rápida no Brasil. O Netlify Drop é mais simples para a primeira vez.

---

## Depois de publicar — checklist

- [ ] Abrir `https://thaislucenapsi.com.br` e conferir o cadeado de segurança
- [ ] Testar o site no celular
- [ ] Clicar em **Vamos conversar** e confirmar que abre o WhatsApp certo
- [ ] Preencher a **triagem** inteira e conferir a mensagem gerada
- [ ] Baixar o **Salvar contato** e conferir se a foto aparece na agenda
- [ ] Enviar o link para si mesmo no WhatsApp e ver se aparece a prévia com a
      imagem de compartilhamento
- [ ] Cadastrar o site no [Google Search Console](https://search.google.com/search-console)
      e enviar o `sitemap.xml`
- [ ] Criar o perfil no **Google Empresas** (pendência do briefing)
- [ ] Fazer o cadastro no **e-Psi** do CRP — exigência da Resolução CFP nº 11/2018
      para atendimento online

---

## E-mail no domínio

Esse caminho não inclui e-mail. Se a Thaís quiser
`contato@thaislucenapsi.com.br` no lugar do Gmail:

- **Zoho Mail** — plano gratuito para 1 domínio e até 5 usuários
- **Google Workspace** — a partir de ~R$ 30/usuário/mês
- **E-mail avulso da Locaweb** — contratado à parte

Em qualquer caso, é só adicionar os registros MX indicados pelo provedor —
no Netlify DNS (caminho A) ou na zona DNS da Locaweb (caminho B).

---

## Para atualizar o site depois

**Netlify:** Deploys → arraste a pasta atualizada. Sobrescreve tudo e publica
uma nova versão, mantendo o histórico.

Trocar uma foto: suba o novo `.webp` em `assets/` com o mesmo nome.
Trocar telefone ou e-mail: edite só o `tl-config.js`.
Ver o `LEIA-ME.md` para o resto.
