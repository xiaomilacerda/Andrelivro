# ANDRÉ BRUNETTO — Ciência, Saúde e Desenvolvimento Humano

Landing page comercial e editorial para palestras e Imersão Corporativa Esphera.

## Stack
Next.js App Router + React + TypeScript + CSS customizado + Lucide. Hospedagem recomendada: Vercel.

## Executar
1. npm install
2. Crie .env.local e configure as variáveis.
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
- [ ] Confirmar autorização para fotos e adicionar a capa oficial quando recebida.
- [ ] Definir URL final e apontar domínio.
- [ ] Inserir link oficial de compra e número do WhatsApp.
- [ ] Configurar Resend e testar formulário end-to-end.
- [ ] Configurar e validar os IDs de mensuração após aprovação de privacidade.
- [ ] Revisar texto de privacidade e políticas conforme tratamento real de dados.
- [ ] Testar responsividade e acessibilidade em celular e desktop.

## Edição fluida 2.1

A abertura usa a foto colorida fornecida pelo autor. A seção do livro apresenta a folha de rosto (p. 3) e o dente-de-leão (p. 4), sem distribuir o PDF. Os relatos de 2019 a 2021 referem-se à prática clínica encerrada. Confirmar a autorização dos depoentes antes da publicação em produção.

Os parâmetros UTM seguem no e-mail da proposta. Para medição opcional, configure NEXT_PUBLIC_GA4_ID, NEXT_PUBLIC_GOOGLE_ADS_ID e/ou NEXT_PUBLIC_META_PIXEL_ID. Os scripts são carregados após aceite. Eventos do Google: proposal_click, whatsapp_click e generate_lead com o campo product. No Meta, o envio aceito pela API gera Lead. Validar o mapeamento das conversões nas contas antes da campanha.

Teste local com npm ci, npm run typecheck, npm run build e npm start. Verifique o formulário nos dois passos, os campos extras da imersão e a navegação por âncora. Em uma cópia do projeto, mantenha as variáveis privadas da hospedagem fora do repositório.
