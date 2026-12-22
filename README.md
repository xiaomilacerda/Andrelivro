# ANDRÉ BRUNETTO — Ciência, Saúde e Desenvolvimento Humano

Landing page comercial e editorial para palestras e Imersão Corporativa Esphera.

## Stack
Next.js App Router + React + TypeScript + CSS customizado + Lucide. Hospedagem recomendada: Vercel.

## Executar
1. npm install
2. Copie .env.example para .env.local e configure as variáveis.
3. npm run dev
4. npm run build para validar antes de publicar.

## Variáveis obrigatórias para formulário funcionar
- RESEND_API_KEY: chave de API Resend.
- LEAD_TO_EMAIL: e-mail destinatário das propostas.
- SITE_FROM_EMAIL: endereço remetente verificado no Resend, por ex. contato@dominio-validado.com.

Sem essas variáveis, a API devolve 503 e não finge que recebeu o contato.

## Variáveis opcionais
- NEXT_PUBLIC_SITE_URL: URL final para SEO, sitemap e canonical.
- NEXT_PUBLIC_WHATSAPP_NUMBER: WhatsApp com país e DDD, somente números (ex.: 5551999999999). A interface só exibe o CTA quando configurado.
- NEXT_PUBLIC_BOOK_URL: link de compra oficial do livro. Sem link confirmado, o livro aparece sem botão de compra.

## Conteúdo
Projeto construído com base no briefing do André Brunetto, mini currículo e material do livro, fornecidos em dezembro de 2026.
O website apresenta palestras e educação; não anuncia consultas ou serviços médicos assistenciais.

## Imagens e revisão editorial
- As fotografias foram fornecidas no Drive do projeto.
- Confirmar autorização de uso de imagens envolvendo participantes de eventos.
- Fotografias de apresentações/eventos não são alegadas como prova de palestras específicas do André.
- A arte do livro em public/images/book-cover.svg é ILUSTRATIVA, não a capa oficial. Substituir pela capa aprovada antes do lançamento público.
- Confirmar cargos, títulos acadêmicos, grafia do nome e link de compra antes da publicação.
- O manuscrito em PDF foi usado apenas como referência interna; não é distribuído pelo site.
- Não usar estatísticas médicas sem fontes, nem promessas de prevenção/cura.

## Estratégia de conversão
Produtos possuem âncoras e links comerciais distintos:
- /#jornada-em-busca-da-cura
- /#longevidade
- /#futuro-da-saude
- /#imersao-esphera

CTAs com parâmetro de origem:
- /?interesse=jornada#contato
- /?interesse=longevidade#contato
- /?interesse=futuro#contato
- /?interesse=imersao#contato

## Checklist de publicação
- [ ] Validar dados profissionais com André.
- [ ] Confirmar autorização para fotos e trocar arte ilustrativa do livro pela capa oficial.
- [ ] Definir URL final e apontar domínio.
- [ ] Inserir link oficial de compra e número do WhatsApp.
- [ ] Configurar Resend e testar formulário end-to-end.
- [ ] Integrar GA4, Meta Pixel e Google Ads somente após fornecer IDs e estruturar consentimento para cookies não essenciais.
- [ ] Revisar texto de privacidade e políticas conforme tratamento real de dados.
- [ ] Testar responsividade e acessibilidade em celular e desktop.
