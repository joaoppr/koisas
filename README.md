# Koisas Landing

Landing page institucional da Koisas, em Next.js 15, React 19, TypeScript e Tailwind CSS 4.

## Requisitos

- Node.js 20.9 ou superior e npm.
- Na máquina de desenvolvimento atual, Node está em `/home/joaoppr/.local/node/bin`.

No WSL, habilite esse Node antes dos comandos:

```bash
export PATH="/home/joaoppr/.local/node/bin:$PATH"
```

## Instalação e execução local

```bash
npm ci
NEXT_PUBLIC_SITE_URL=http://localhost:3000 npm run dev -- --hostname 0.0.0.0 --port 3000
```

Abra `http://localhost:3000`.
Se o servidor de produção já estiver ocupando a porta 3000, encerre-o antes de iniciar o modo de desenvolvimento.

Para testar o build de produção localmente:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000 npm run build
npm run start -- --hostname 0.0.0.0 --port 3000
```

## Configuração

Copie `.env.example` para `.env.local` e informe os valores oficiais antes de uma publicação:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_WHATSAPP_URL`
- `NEXT_PUBLIC_INSTAGRAM_URL`
- `NEXT_PUBLIC_FACEBOOK_URL`

Os links de contato e redes são omitidos quando não configurados. Não coloque segredos em variáveis `NEXT_PUBLIC_*`.

## Verificações

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Pendências de conteúdo antes de publicar

- Confirmar e substituir os links de busca por Koisas nos marketplaces pelos links oficiais das lojas, quando disponíveis. Os links atuais são buscas, não comprovam que a página seja a loja oficial.
- Preencher e validar os canais de contato e redes sociais oficiais.
- Validar com a empresa os dados institucionais e comerciais publicados (CNPJ, marcos históricos, quantidade de produtos/pedidos e número de marketplaces).
- Confirmar quais marketplaces devem aparecer como ativos ou “em breve”.

Essas pendências não impedem a execução local. A página não cria contatos ou links oficiais quando os valores não foram fornecidos.

## Publicação (GitHub Pages)

O site é exportado como estático (`output: "export"`, saída em `out/`) e publicado em `https://koisas.net` pelo workflow `.github/workflows/deploy.yml` a cada push em `main`. O domínio fica em `public/CNAME`. Em Settings → Pages, a origem deve ser "GitHub Actions".
