# Fernanda Alferes | Nutricionista em Florianópolis

Site editorial de Fernanda Alferes (@nutrifernandaalferes), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta a nutrição clínica funcional com foco em emagrecimento e grupos de emagrecimento, o processo de agendamento, respostas a dúvidas e o link de contato. Florianópolis/SC.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- TODO WhatsApp: o número de agendamento não estava exposto nas fontes públicas (o link da bio é o agregador bio.site/FernandaAlferesNutri). Os CTAs apontam para esse link de contato até o número ser confirmado; ao confirmar, preencher `phone`/`displayPhone` em `lib/site.ts`.
- CRN 52802, clínica funcional, 10 anos com emagrecimento e referência em grupos de emagrecimento conforme declarados na bio do Instagram; cidade Florianópolis/SC conforme o nome do perfil.
- Modalidade de atendimento (presencial/online) e endereço não confirmados — não afirmados no site.
- Paleta extraída das fotos da profissional (azul-mar profundo, areia, coral e dourado) — interpretação visual, não é identidade oficial dela.
- Monograma "FA" criado para este site; substituir pelo logo oficial se ela tiver um.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: WhatsApp, endereço, modalidades de atendimento e textos antes da divulgação oficial.
