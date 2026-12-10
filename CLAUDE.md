# Landing page — Dra. Nicole Benevenuto

Site pessoal da Dra. Nicole (harmonização orofacial e estética, BH): https://www.dra-nicole-benevenuto.com.br. É **específico dela, não é produto**.

## Escopo

- **Pertence aqui:** textos, fotos, layout, SEO e JSON-LD do site público.
- **NÃO pertence aqui:**
  - sistema da clínica (pacientes, agenda, estoque) → repo `clinica-dra-nicole-benevenuto`;
  - dados oficiais de contato, Google, contas, marketing e Instagram → repo `nicole-gestao`.

## Dados de contato

A fonte da verdade é `nicole-gestao/empresa/contatos.md`. Aqui eles aparecem repetidos porque o código precisa deles: `src/constants/index.ts` (`CONTACT_INFO`) e o JSON-LD em `index.html`. Se um dado mudar, atualize primeiro o `contatos.md`, depois os dois lugares daqui.

## Técnico

- React 19 + Vite 7 + Tailwind 3.4, pnpm. Comandos: `pnpm dev`, `pnpm build`, `pnpm lint` (não há testes).
- Conteúdo (tratamentos, depoimentos, contato) em `src/constants/index.ts`. Seções em `src/components/sections/`.
- Identidade igual à do sistema: tokens ameixa + dourado no `tailwind.config.js`, Cormorant Garamond + Manrope via `@fontsource`, logo NB em `src/assets/`.
- Foto em `public/dra-nicole.webp`; prévia de compartilhamento em `public/dra-nicole-compartilhar.jpg` (1200×630).
- Links de WhatsApp sempre por `api.whatsapp.com/send` (`src/utils/whatsapp.ts`), nunca `wa.me`.

## Publicação

**A Vercel publica em produção a cada push na `main`, em segundos.** Pergunte antes de mesclar ou dar push na `main`. Rode `pnpm build` e `pnpm lint` antes.

## Regras de conteúdo

- A Nicole não faz mais odontologia geral: só HOF e estética.
- Textos informativos, **sem promessa de resultado, sem antes/depois e sem preço como chamariz**. As regras completas do conselho estão em `nicole-gestao/marketing/CLAUDE.md`.
- Não invente depoimentos, números ou selos. Onde faltar algo, use `TODO:`.
