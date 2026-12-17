# ⚡ GS Soluções Digitais — Portfólio

Site estático de divulgação: **+20 sistemas prontos** com demonstração via WhatsApp.
Feito para vender no WhatsApp, Instagram e TikTok.

🌐 Produção: https://gssolucoesdigitaisapp.com.br/ (GitHub Pages + domínio próprio)
🌐 Fallback: https://gersondahora1993-sketch.github.io/gs-solucoes-digitais/ (redireciona p/ o domínio)
🔧 Local: `http://localhost:8080`
📲 WhatsApp: https://wa.me/5522997870184
📸 Instagram: https://instagram.com/gs.devbr

## URLs e domínio (padrão do projeto)

- **Portfólio (apex):** `https://gssolucoesdigitaisapp.com.br` → arquivo `CNAME` + GitHub Pages
- **Cada segmento/sistema tem subdomínio próprio:** `https://<segmento>.gssolucoesdigitaisapp.com.br/`
- Demo do PetShop: `https://petshop.gssolucoesdigitaisapp.com.br/`

DNS no Registro.br (zona `gssolucoesdigitaisapp.com.br`):

```
A      @       185.199.108.153
A      @       185.199.109.153
A      @       185.199.110.153
A      @       185.199.111.153
CNAME  www     gersondahora1993-sketch.github.io
A      petshop 5.222.31.125
# opcional: A * 5.222.31.125  → novos segmentos resolvem sozinhos
```

## Estrutura

```
.
├── index.html  → página principal
├── styles.css  → tema dark responsivo
├── app.js      → 20 sistemas + filtros + links WhatsApp
└── logo.png    → logo + favicon
```

## Demos ao vivo

Todos rodam em `gssolucoesdigitaisapp.com.br` (servidor 5.222.31.125), cada um no seu subdomínio:

| Segmento | Sistema | URL |
|---|---|---|
| Delivery | BruceBurguer | https://deliverybruce.gssolucoesdigitaisapp.com.br/ |
| Loja de Roupas | Nyellen Fashion | https://nyellenfashion.gssolucoesdigitaisapp.com.br/ |
| Barbearia | BarberFlow | https://barbershop.gssolucoesdigitaisapp.com.br/ |
| PetShop | PetShop Gestão | https://petshop.gssolucoesdigitaisapp.com.br/ |
| Personal Trainer | GS Personal Pro | https://gspersonalpro.gssolucoesdigitaisapp.com.br/ |
| Depósito de Gás | Hora do Gás | https://horadogas.gssolucoesdigitaisapp.com.br/ |
| Climatização | ClimaGs | https://climags.gssolucoesdigitaisapp.com.br/ |
| Análise Esportiva | GS Stats | https://gsstatspro.gssolucoesdigitaisapp.com.br/ |
| Cobranças (SaaS) | Nexo | https://nexo.gssolucoesdigitaisapp.com.br/ |

Cada card correspondente em `app.js` tem o campo `demo` e exibe o botão azul "Ver sistema ao vivo".
Obs.: `salaoestetica.gssolucoesdigitaisapp.com.br` existe no DNS mas serve o BarberFlow com certificado inválido — não foi linkado.

## Rodar local

```powershell
# Python (sem instalar nada)
python -m http.server 8080
# abrir http://localhost:8080
```

Ou arraste a pasta para Vercel / Netlify para ganhar link público.

## Personalizar

- WhatsApp: troque `5522997870184` em `index.html` e `app.js:1` (`const WA`)
- Sistemas: edite o array `items` em `app.js:2-22`
- Categorias: edite `cats` em `app.js:23`
- Bio Instagram: botão `copyBio` em `index.html:99` + `app.js:45-48`

## Segmentos atendidos

Lojas de roupas, academia, personal, lava jato, estética automotiva, barbearia, delivery (hamburgueria, lanchonete, pizzaria, sorveteria, açaiteria), distribuidora de doces, depósito de bebidas e gás, padaria, peças, supermercado, material de construção, confeitaria, utilidades, climatização e mais.

## Deploy

Hospedado no GitHub Pages a partir da branch `main` (pasta `/`), com domínio próprio `gssolucoesdigitaisapp.com.br` (arquivo `CNAME`).

1. `git push origin main` → Pages rebuilda sozinho
2. Domínio próprio configurado em Settings > Pages + DNS no Registro.br (tabela acima)
3. Para cada novo segmento, publique em `<segmento>.gssolucoesdigitaisapp.com.br` e adicione o link no campo `demo` do item em `app.js`

© 2026 GS Soluções Digitais
