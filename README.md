# João Magrini — Portfólio
Next.js App Router, TypeScript e Tailwind CSS. Conteúdo em português, layout responsivo e identidade editorial própria.

## Executar
```sh
npm install
npm run dev
```
Acesse http://localhost:3000.

## Validação
```sh
npm run lint
npx tsc --noEmit
npm run build
```

## Editar conteúdo
`src/data/portfolio.ts` centraliza contatos, projetos, experiências e stack. Para adicionar um trabalho, adicione um objeto em `projects`. `featured: true` o inclui na home. `year` e `caseStudyUrl` são opcionais; não foram inventadas datas. Configure `profile.email` para exibir o e-mail.

Capturas reais dos sites ficam em `public/projects/<slug>/preview.png`. Logos fornecidas estão em `public/logos`; Pareto em SVG, Adapta e Brazil Beef Quality em PNG original. Substitua o arquivo e seu path nos dados para trocar uma logo.

## Publicar
Configure `NEXT_PUBLIC_SITE_URL` com o domínio final (veja `.env.example`) antes do build. Isso ativa o canonical e preenche o sitemap e sua referência no robots.txt. A imagem Open Graph é gerada em `/opengraph-image`. Não há analytics nem formulário com armazenamento; o contato principal abre o WhatsApp informado.

## Assets
As screenshots foram capturadas das páginas públicas em 16/09/2026. Os arquivos de marca foram enviados pelo proprietário. `output/playwright` contém evidências locais de verificação e não faz parte do site.

## Animações
O hero usa o diagrama HTML original. `src/components/motion.tsx` cuida das entradas no scroll e da inclinação dos projetos. As animações respeitam `prefers-reduced-motion`, e o conteúdo permanece acessível sem JavaScript.
