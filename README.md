# Ariane Pastana Advocacia e Consultoria Jurídica

Site institucional que apresenta as áreas de atuação, informações sobre atendimento, perguntas frequentes e artigos jurídicos. O projeto usa Next.js, React e Sharp.

## Demonstração

![Página inicial do site da Ariane Pastana, com apresentação do escritório e links para atendimento e áreas de atuação](docs/demo/pagina-inicial.webp)

## Executar localmente

Use Node.js 22.12 ou superior.

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A coleção de artigos fica em `/artigos/` e a política de privacidade em `/privacidade/`.

## Gerar a versão estática

Com o painel desativado, execute `npm run build`. Os arquivos para hospedagem estática são gerados em `out/`.

Para configurar a URL pública, defina `NEXT_PUBLIC_SITE_URL` com o endereço completo. A indexação em produção exige uma URL HTTPS e `NEXT_PUBLIC_ALLOW_INDEXING=true`.

## Painel administrativo local

O painel permite editar e publicar textos, artigos e imagens. Para habilitá-lo, pare o servidor e execute:

```bash
npm run admin:setup
npm run dev
```

Abra [http://127.0.0.1:3000/admin/](http://127.0.0.1:3000/admin/) e use as credenciais exibidas na configuração inicial. O script grava as variáveis em `.env.local`. O conteúdo publicado e as imagens enviadas ficam em `.site-data/` por padrão, com diretório configurável por `SITE_DATA_DIR`. Preserve esse diretório para manter as alterações do painel.
