# Efshop — Landing Page

Landing page institucional da Efshop (atacado & varejo), construída em Next.js 16 + Tailwind CSS 4, com geração de leads via WhatsApp e uma área administrativa para gerenciar produtos.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000 (ou a porta exibida no terminal).

## Área do funcionário (`/admin`)

- Senha padrão local: **efshop123** (definida em `lib/auth.js`, sobrescrevível pela variável de ambiente `ADMIN_PASSWORD`).
- Permite adicionar, editar e remover produtos (nome, preço, categoria, descrição e imagem — por URL ou upload de arquivo).
- Copie `.env.local.example` para `.env.local` para customizar a senha e o segredo de sessão em dev.

## Antes de publicar

1. **Número de WhatsApp**: troque o placeholder `5511999999999` em [`lib/whatsapp.js`](lib/whatsapp.js) pelo número real da loja.
2. **Imagens reais**: os produtos e seções institucionais usam placeholders visuais (gradiente + ícone) até que fotos reais sejam enviadas. Basta colar a URL da imagem (ou fazer upload) em cada produto pela área `/admin`, ou substituir os `PlaceholderImage` nas seções institucionais por `<img>` reais.
3. **Persistência em produção (Vercel)** ⚠️: hoje os produtos são salvos em `data/products.json` e as imagens enviadas em `public/uploads/`, via escrita direta em disco — isso funciona perfeitamente em desenvolvimento local, mas o filesystem da Vercel é **somente leitura** em produção. Ou seja, o site publicado vai funcionar normalmente, mas edições feitas em `/admin` **não vão persistir** entre deploys/instâncias até conectarmos um armazenamento persistente (recomendado: Vercel Blob para imagens + Vercel KV/Postgres para a lista de produtos). Avise se quiser que eu já deixe isso conectado antes do deploy.
4. **Endereço, telefone, e-mail e mapa**: são placeholders no rodapé/seção de contato — atualizar com os dados reais da loja.

## Deploy na Vercel

```bash
npm run build
```

Depois, importe o projeto na Vercel normalmente (ou rode `vercel`). Configure as variáveis de ambiente `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` no painel do projeto antes do primeiro deploy em produção.
