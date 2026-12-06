# NexoDoa

Aplicação web Angular para a plataforma de doações empresariais. A estrutura
segue o padrão do Angular CLI, com a aplicação na raiz e páginas, componentes,
serviços e rotas separados por responsabilidade.

## Executar localmente

Requer Node.js e npm.

```bash
npm install
npm run dev
```

Abra `http://localhost:4200/` no navegador. Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura

```text
src/
  app/
    componentes/       # Layouts e componentes compartilhados
    paginas/           # Uma pasta por tela ou funcionalidade
    servicos/          # Integrações da interface
    modelos/           # Tipos da aplicação
    guardas/           # Proteção de rotas
    interceptadores/   # Configuração das requisições HTTP
    rotas.ts           # Rotas da aplicação
```

Para criar uma nova tela, gere um componente Angular e registre sua rota:

```bash
npx ng generate component paginas/nome-da-tela
```

## Integração com API

Este repositório contém somente o frontend. As telas que dependem de
autenticação, catálogo e administração ainda fazem requisições para `/api`;
para esses fluxos funcionarem, é necessário fornecer uma API externa e
encaminhar essa rota até ela. Não há backend, banco de dados ou dados
demonstrativos neste projeto.

Os nomes e textos da interface e da documentação seguem o português brasileiro.
