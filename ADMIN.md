
# Painel administrativo

O painel permite publicar textos, fotos e perguntas frequentes. As mudanças aparecem no site quando a publicação termina. A edição acontece no navegador até clicar em **Publicar alterações**.

## Usar no computador

Execute `npm run admin:setup` para gerar a configuração e `npm run dev -- --hostname 127.0.0.1` para iniciar o site. Abra `http://127.0.0.1:3000/admin/` e use a senha indicada por `SITE_ADMIN_PASSWORD` em `.env.local`. Guarde o arquivo em local privado.

A aba **Textos** organiza os campos por seção. Em **Fotografias**, selecione um arquivo de até 6 MB e descreva a foto. Em **Perguntas frequentes**, edite, adicione ou remova perguntas nos grupos disponíveis. Abra o site em outra aba depois de publicar para conferir o resultado.

## Hospedagem com painel

A publicação com painel usa uma instância Node.js de Next.js com volume persistente. Configure estas variáveis no ambiente de build e execução, execute `npm ci` e `npm run build`, e inicie com `npm start`.

| Variável | Valor |
| --- | --- |
| `SITE_ADMIN_ENABLED` | `1` |
| `SITE_ADMIN_ORIGIN` | Origem HTTPS do site, como `https://seu-dominio.com.br` |
| `SITE_ADMIN_PASSWORD` | Senha exclusiva com pelo menos 16 caracteres |
| `SITE_ADMIN_SECRET` | Segredo aleatório independente com pelo menos 32 caracteres |
| `SITE_DATA_DIR` | Caminho absoluto de um volume persistente, gravável pelo serviço |

O proxy precisa encaminhar as rotas do painel, da API e de mídia e aceitar envios de até 28 MB. Mantenha apenas uma instância escrevendo no volume, faça backup do diretório de dados e entregue a senha à responsável por um canal privado. O painel não coleta dados de clientes.

Com `SITE_ADMIN_ENABLED=0`, o build mantém a exportação estática em `out/`, com o conteúdo padrão do projeto. O painel e as publicações do volume ficam disponíveis no modo com servidor. A hospedagem atual baseada em `out/` precisa de um ambiente Node.js para oferecer edição e publicação online.
