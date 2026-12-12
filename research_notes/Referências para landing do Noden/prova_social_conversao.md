# Prova social, confiança e conversão em landing pages de apps de notas / second brain (dez/2026), com foco no Noden

Coleta feita em 12/12/2026. Páginas obtidas com WebFetch (texto renderizado resumido por modelo) e com curl mais extração de texto. **Não foi possível obter:** logseq.com (SPA, o HTML só traz o título "Logseq: A privacy-first, open-source knowledge base"), anytype.io/testimonials (renderizado em JS, sem texto), API do GitHub para contagem de estrelas (sem resposta), cxl.com, nngroup.com e unbounce.com (domínios bloqueados pela rede desta sessão). Os dados desses três sites de pesquisa vêm só de trechos de busca, o que está sinalizado em cada item.

Observação de método: o WebFetch resume a página com um modelo pequeno, então seções em carrossel ou carregadas tarde podem ter ficado de fora. "Nenhum" significa "não encontrado no texto obtido", não uma ausência confirmada.

## 1. Comparativo por app: depoimentos, números, comunidade, história da equipe, segmentação, FAQ, CTA final, changelog

### Takeaway
Os grandes (Notion) usam logos de clientes e não usam depoimentos. Os independentes trocam logos por três coisas: comunidade (Discord, fórum, plugins, templates), manifesto ou valores ("pago pelos usuários, não por investidores") e changelog ou roadmap públicos. Quase nenhum desses sites tem FAQ na home. Capacities é o caso mais completo de prova social para equipe pequena.

### Cited Findings

**Notion (www.notion.com)**
- Nenhum depoimento, nenhum número de usuários, nenhuma nota. A prova social é uma faixa de logos com o título "The smartest teams already work this way.": OpenAI, A24, Figma, Ramp, Cursor, Substack, Nvidia, Clay, Lamborghini, Vercel, Discord e outros — [Notion](https://www.notion.com)
- Menu de segmentação "Notion for": Enterprise, Small businesses, Startups, Developers. A galeria de templates aparece como "Templates" e como "Marketplace" no rodapé, além de link para "Community" — [Notion](https://www.notion.com)
- Sem FAQ na home. CTA final: "Join the new way of working." com os botões "Get Notion free" e "Request a demo". Changelog "What's New" (/releases) no menu superior e no rodapé. "About us" fica no rodapé. Sem roadmap — [Notion](https://www.notion.com)

**Obsidian (obsidian.md)**
- Home sem depoimentos, sem números e sem logos de imprensa. A prova social é toda de comunidade: card "Join us on Discord" ("Get help, ask questions, meet other Obsidian users"), card "Discussion forum", "thousands of plugins" (sem número exato) com 5 plugins da comunidade citados pelo nome do autor (Calendar de Liam Cain, Dataview de Michael Brenan etc.) e GitHub no rodapé — [Obsidian](https://obsidian.md)
- Privacidade como confiança: "Your thoughts are yours", notas ficam no dispositivo e ninguém lê, "not even us". Formatos abertos, sem aprisionamento — [Obsidian](https://obsidian.md)
- Changelog (/changelog) e Roadmap (/roadmap) ficam **no menu principal e no rodapé**. Sem FAQ. CTA final: "It's your time to shine." com o botão "Get Obsidian" — [Obsidian](https://obsidian.md)
- A página About é um manifesto com 5 princípios (Yours, Durable, Private, Malleable, Independent). "Independent" diz: "we are 100% supported by our users, not investors." Em "Who makes Obsidian?": "We're a small team focused on helping you think better." Cada membro tem foto, @usuário e uma linha bem-humorada (CEO Steph Ango: "he fights for the users"). Há até a gata do escritório ("Sandy, Office cat"). A história de origem tem uma frase: "Erica started Obsidian in 2020 to build the perfect note-taking app™ for her notes." — [Obsidian About](https://obsidian.md/about)

**Heptabase (heptabase.com)**
- Sem depoimentos e sem números. A prova é feita de 2 selos do Product Hunt ("Top Post", "Golden Kitty") e da faixa "Backed by top-tier investors" com Y Combinator, Kleiner Perkins, HOF Capital e Moving Capital — [Heptabase](https://heptabase.com)
- Comunidade: galeria de whiteboards feitos por usuários (Learning, Business, Psychology, com nome do criador) e links para Discord, Twitter e Reddit. Sem seção "sobre", sem personas explícitas ("anyone who wants to understand and create knowledge"), sem FAQ e sem faixa de CTA final. CTA no topo: "Start your 7-day trial". Changelog e roadmap públicos ficam no wiki (wiki.heptabase.com/changelog e /roadmap) — [Heptabase](https://heptabase.com)

**Capacities (capacities.io)**: o exemplo mais rico para equipe pequena
- 12 depoimentos ao todo. 5 ficam espalhados entre os blocos de funcionalidade e 6 ficam numa seção "Do not just take our word for it". A atribuição é por **papel e origem**, não por nome: "Developer (Discord)", "Scientist (LinkedIn)", "Writer (Discord)", "User with ADHD (message)", "Long-time User (message)", "New User (Discord)". Mais 1 depoimento fica dentro da aba de persona Writers — [Capacities](https://capacities.io)
- Números: "Trusted by 50,000+ active knowledge workers" no hero. Product Hunt "Product of the Day" com nota 4.8 de 198 avaliações. Discord com "10,000+ members". Logos de imprensa: The Observer, Hard Fork, FAZ, Fast Company, The Verge, heise. "Featured in Fast Company" no hero — [Capacities](https://capacities.io)
- Mensagens de independência: "Funded by users. Not VCs.", "For you. Not your team.", "Export everything. Always.", "Hosted in Europe. Encrypted.", "Independent, European, funded by users." Os dados estruturados citam a empresa como bootstrapped (Capacities Labs GmbH, Freiburg) e os cofundadores Steffen e Michael, com páginas de equipe — [Capacities](https://capacities.io)
- Abas de persona: Writers, Researchers, Developers, Students, Managers, Founders, Personal Use. Cada aba traz tipos de objeto de exemplo (Writers: Characters, Worlds, Chapters, Research). Há uma página comparativa "Why people switched from Notion and Obsidian" (/why-capacities) — [Capacities](https://capacities.io)
- Sem FAQ na home e sem link de changelog ou roadmap encontrado. CTA final: "Ready to think clearly?" com os botões "Start Free" e "Discover Product" e os microtextos de redução de risco "Free forever plan · No credit card required · Full export anytime" — [Capacities](https://capacities.io)

**Reflect (reflect.app)**
- O produto agora aparece como "Reflect Open": Mac grátis, iPhone e iPad pagos, código aberto no GitHub — [Reflect](https://reflect.app)
- "Wall of love" com o título "Loved by thinkers": 8 posts do X/Twitter, cada um com nome e @ (ex.: Sean Rose: "just the right amount of simple/fast for a personal note taking app"; Chris: "The back-linking makes associations effortless."), exibidos duas vezes em marquee (16 itens). Ficam no meio da página — [Reflect](https://reflect.app)
- Seção sobre a equipe: "We're an indie team dotted across the globe". Missão: "Our mission is to improve the way people think by making a jolly good note-taking app." Links para "Our team" e "Our values". O changelog é o GitHub Releases, linkado no menu e no rodapé. Sem roadmap, sem FAQ e sem números. CTA final: "Think better with Reflect" / "Never miss a note, idea or connection." / "Download Reflect Open" — [Reflect](https://reflect.app)

**Craft (www.craft.do)**
- 4 depoimentos com **primeiro nome apenas** (Tom, Amity Sensei, Deanna, Leo), cada um colado a uma seção de funcionalidade. Leo usa comparação: "way more functional than Apple or Google Notes while being much easier to use than Notion." — [Craft](https://www.craft.do)
- Prêmios no lugar de logos: App Store "Mac App of the Year", finalista do Apple Design Awards, Webby ("Awarded three times"), German Design Award. A nota 4.8 de 25.000 avaliações aparece só nos dados estruturados, não na página visível — [Craft](https://www.craft.do)
- Segmentação por **personagens com nome, profissão e o que guardam**: Tom (podcaster: atas, posts), Gian (gerente de obra: relatórios, quadros de projeto), Aaron (estudante: anotações de curso) e outros, 9 no total em carrossel. Comunidade: "200+ builders Explore community templates" e templates iniciais (Reading Tracker, Dream Journal...). Sem seção sobre, sem FAQ. CTA final: "Let's get started" / "Start for free. No credit card required." / "Continue on web" e "Download on the App Store". O changelog ("whats-new") não tem link visível — [Craft](https://www.craft.do)

**Anytype (anytype.io)**
- Na home, o menu leva a "Use Cases, Pricing, FAQ, Community, Blog, Docs, Testimonials, GitHub". A home em si tem 3 promessas numeradas de privacidade ("Nobody can see what's in your vault, except for you", "Nobody can stop you from accessing your data", "Nobody is mediating the connection between your devices"). Rodapé: "Made by Any — a Swiss association" com links "What Why Who" — [Anytype](https://anytype.io)
- A FAQ (página separada) responde a: como começar (indicando criadores de conteúdo da comunidade pelo nome), SO e dispositivos, app móvel, galeria pública de templates ("ANY Experience Gallery"), segurança dos dados, se dá para testar antes de pagar, **frequência de atualização ("We aim to ship a cross-platform release once per month")** com links para changelog e roadmap, licença, stack técnica, como contribuir e "Why does the website say 'ANY–A Swiss Association'?" — [Anytype FAQ](https://anytype.io/faq)
- O conteúdo da página de depoimentos não pôde ser lido (JS) — [Anytype](https://anytype.io/testimonials)

**Tana (tana.inc)**
- A tana.inc virou um "agentic meeting platform" e o outliner de notas foi para outliner.tana.inc. Prova: 1 depoimento com nome completo e cargo (Johan Brand, cofundador do Kahoot!) e uma faixa de conformidade ("SOC 2 Type 2, GDPR compliant, HIPAA expected Q1 2027, EU hosting, SSO, No training on your data"). CTA: "Get started with Tana / 14-day free trial · No credit card required". Personas B2B: times de produto/eng, vendas, founders/execs, consultores/investidores — [Tana](https://tana.inc)

**Mem (get.mem.ai)**
- A página virou um aviso de encerramento: carta assinada "Kevin, Founder and CEO" ("we've made the difficult decision to bring Mem to a close"). CTA final: "Take your notes with you before January 15, 2027." com os botões "Move your notes →" e "Log in to export your notes". Antes disso, as personas eram Founders & Solopreneurs, Consultants & Advisors, Executives & Managers e Content Creators — [Mem](https://get.mem.ai)

**Logseq (logseq.com)**: não renderizado. Só o título foi obtido: "A privacy-first, open-source knowledge base" — [Logseq](https://logseq.com)

### Inferences
- Nenhum dos 10 sites tem FAQ na home (o Anytype tem uma página de FAQ à parte). A FAQ de 9 perguntas do Noden já está acima da média da categoria. O que falta são os temas de confiança (ver seção 4).
- Changelog e roadmap linkados no menu (Obsidian, Notion, Reflect) ou explicados na FAQ (Anytype, "uma release por mês") funcionam como prova de que o produto está vivo. Para indie isso pesa mais que para os grandes.
- O encerramento do Mem mostra por que "exporte tudo, sempre" (Capacities) e formatos abertos (Obsidian) viraram argumentos de confiança. Quem adota um app de um dev solo vai perguntar: e se ele parar?

### Gaps
- Logseq e a página de depoimentos do Anytype não puderam ser lidos. As contagens de estrelas no GitHub (Logseq, Anytype, Reflect Open) não foram obtidas.
- As páginas About de Heptabase, Craft, Tana e Capacities não foram abertas, e a página de equipe do Capacities também não.

## 2. Como equipes pequenas mostram credibilidade sem logos grandes, e substitutos honestos para quem ainda não tem depoimentos

### Takeaway
Os padrões recorrentes entre os indies são: (a) manifesto ou valores com independência financeira, (b) rosto e nome da equipe com tom pessoal, (c) comunidade com link direto, (d) changelog e roadmap públicos, (e) garantias de privacidade e exportação, (f) selos de terceiros (Product Hunt, prêmios) e (g) depoimentos atribuídos por papel e canal de origem, em vez de cargo corporativo.

### Cited Findings
- Obsidian: manifesto com "100% supported by our users, not investors", equipe com foto, @ e humor, e história de origem em uma frase — [Obsidian About](https://obsidian.md/about)
- Capacities: "Funded by users. Not VCs.", "Independent, European, funded by users.", depoimentos marcados como "(Discord)", "(LinkedIn)" e "(message)" — [Capacities](https://capacities.io)
- Reflect: "We're an indie team dotted across the globe", missão bem-humorada, changelog no GitHub — [Reflect](https://reflect.app)
- Anytype: a origem geográfica e jurídica explicada na FAQ ("Why does the website say 'ANY–A Swiss Association'?") e o ritmo de releases declarado — [Anytype FAQ](https://anytype.io/faq)
- Heptabase, que tem investidores, usa selos do Product Hunt e logos de investidores (YC, Kleiner Perkins) como substituto de logos de clientes — [Heptabase](https://heptabase.com)
- Mem: o fechamento com prazo para exportar mostra o risco que o usuário percebe — [Mem](https://get.mem.ai)
- NN/g (via trecho de busca; o site estava bloqueado): os 4 fatores de confiança de Nielsen (1999) são design quality, up-front disclosure, comprehensive and current content e connection to the rest of the web. "Sites that omitted basic information were almost immediately ruled out", e pedir dados pessoais antes de deixar explorar degrada a confiança — [NN/g Trustworthy design](https://nngroup.com/articles/trustworthy-design/); [NN/g 4 Trustworthiness Factors](https://www.nngroup.com/videos/4-trustworthiness-factors/)
- Digital.gov recomenda exibir o contato com destaque e links claros para políticas e documentação — [Digital.gov](https://digital.gov/resources/an-introduction-to-trust)

### Inferences
- Substitutos honestos que servem ao Noden enquanto não há depoimentos: carta do fundador com foto e nome ("Feito por [nome], dev independente em [cidade], Brasil"), changelog público com datas (o "comprehensive and current content" do NN/g), roadmap ou "no que estou trabalhando", link para um canal da comunidade (WhatsApp, Telegram ou Discord), política de privacidade e LGPD mais garantia de exportação, e um e-mail de contato direto.
- "Feito no Brasil" ou "em português, com nota fiscal brasileira" funciona como o "Hosted in Europe" do Capacities: um diferencial local verificável, não uma alegação vaga. Nenhum concorrente global importa NF-e.
- Não inventar números. Contagens só depois que forem reais. O padrão do Capacities ("50,000+", Discord "10,000+") só funciona porque os números são verificáveis.

### Gaps
- Não há estudo quantitativo encontrado sobre o efeito de uma "nota do fundador" ou de um changelog na conversão. A recomendação é inferida das práticas da categoria e dos fatores do NN/g.

## 3. Segmentação por persona: como é feita e se é eficaz

### Takeaway
São três formatos: abas por persona com exemplos concretos (Capacities, que é o mais próximo das abas do Noden), personagens com nome e profissão em carrossel (Craft) e menu "para quem" voltado a tamanho de empresa (Notion, Tana, Mem). Não foi encontrada evidência quantitativa pública sobre a eficácia.

### Cited Findings
- Capacities: 7 abas (Writers, Researchers, Developers, Students, Managers, Founders, Personal Use), cada uma com tipos de objeto específicos e, no caso de Writers, um depoimento da própria persona — [Capacities](https://capacities.io)
- Craft: 9 personagens (ex.: "Gian, Site Manager — work reports, project boards, personal wiki"; "Aaron, Student — course notes, project outlines") — [Craft](https://www.craft.do)
- Notion: "Notion for" Enterprise, Small businesses, Startups, Developers. Mem: Founders & Solopreneurs, Consultants, Executives, Content Creators. Tana: 4 públicos B2B — [Notion](https://www.notion.com); [Mem](https://get.mem.ai); [Tana](https://tana.inc)
- Obsidian e Heptabase não segmentam por persona — [Obsidian](https://obsidian.md); [Heptabase](https://heptabase.com)

### Inferences
- As abas do Noden (Estudos, Vida pessoal, Pequeno negócio, Oficina) seguem o padrão Capacities. A melhoria de maior alavanca é colocar dentro de cada aba (1) um exemplo concreto do que se guarda (como os tipos de objeto do Capacities ou a lista do Craft) e, quando houver, (2) um depoimento daquela persona. "Oficina" é um nicho vertical que nenhum concorrente tem e merece prova específica (ex.: um print real de OS ou estoque de peças, com permissão).

### Gaps
- Sem A/B test público sobre segmentação por persona em landing B2C.

## 4. Evidências de CRO sobre depoimentos e sinais de confiança (B2C SaaS) e o contexto do Brasil

### Takeaway
As evidências mais sólidas dizem que os primeiros poucos depoimentos ou avaliações têm o maior efeito marginal, que depoimentos perto do CTA ajudam e que a credibilidade depende de pessoa identificável e de detalhe. No Brasil, a maioria lê avaliações antes de comprar, mas desconfia de elogios genéricos.

### Cited Findings
- Spiegel Research Center (Northwestern, 2017, dados da PowerReviews, mais de 100 mil SKUs, varejo e não SaaS): a probabilidade de compra com 5 avaliações é 270% maior que com 0. O benefício marginal cai rápido depois das 5 primeiras. O efeito é maior para itens mais caros (+380% contra +190%). Críticos lembram que a comparação é de 5 contra 0 avaliações e mede probabilidade de compra — [Spiegel Research Center](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales); [Lipscore](https://lipscore.com/blog/product-reviews-increase-your-online-sales-by-270/)
- CXL (via trecho de busca; o site estava bloqueado): mover testes de depoimentos para perto do botão (2 acima e 2 abaixo) gerou cerca de 64,5% de aumento numa página de eBook (Michael Aagaard). É um teste único. O VWO sugere que o ganho vem de o depoimento ser visto antes do CTA — [CXL testimonials](https://cxl.com/blog/how-why-you-should-invest-in-getting-good-testimonials-w-examples/); [VWO](https://vwo.com/blog/testimonials-improve-conversion-rate)
- Também existe um estudo original da CXL com eye-tracking sobre tipos de prova social, mas os resultados não puderam ser lidos — [CXL research](https://cxl.com/research-study/social-proof/)
- Smashing Magazine alerta para o excesso de prova social ("less is more") — [Smashing Magazine](https://smashingmagazine.com/2019/09/too-much-social-proof)
- Brasil: pesquisa do Reclame Aqui (fev/2025, 2,3 mil consumidores) diz que cerca de 8 em 10 leem opiniões antes de comprar. A CNN Brasil registra que 53% dizem confiar na opinião de terceiros — [CNN Brasil](https://www.cnnbrasil.com.br/economia/financas/8-em-cada-10-pessoas-consideram-avaliacoes-antes-de-comprar-diz-pesquisa/); [Central do Varejo](https://centraldovarejo.com.br/8-em-cada-10-consumidores-leem-opinioes-antes-de-comprar-aponta-pesquisa-do-reclame-aqui/)
- Brasil: 64% descartam a loja se a avaliação no Reclame Aqui for ruim — [SBT News](https://sbtnews.sbt.com.br/noticia/economia/87-dos-brasileiros-vao-usar-i-as-na-black-friday)
- Brasil: o levantamento "O Mapa da Busca no Brasil 2026" (Optimiza, mil consumidores, citado em matéria) diz que comentários genéricos ou muitos comentários em pouco tempo despertam desconfiança. Fonte secundária — [InfoMoney](https://www.infomoney.com.br/?p=3419567)
- Ressalva: quase todos os dados brasileiros vêm do Reclame Aqui, que tem interesse comercial no tema, e tratam de varejo, não de SaaS.

### Inferences
- Para o Noden, 3 a 5 depoimentos reais e específicos (nome e cidade ou ofício, p.ex. "dono de oficina em Campinas") valem mais que um mural grande. Isso é coerente com o retorno decrescente do Spiegel e com a desconfiança brasileira de elogios genéricos.
- Colocar o primeiro depoimento ou sinal de confiança perto do CTA principal e da faixa final segue o teste da CXL, com a ressalva de que é um teste único.

### Gaps
- Não foram encontrados estudos de CRO específicos de SaaS B2C no Brasil, nem estudos sobre o efeito de "Feito no Brasil" na conversão. O papel da política de privacidade e da LGPD como sinal de confiança não foi coberto por fonte obtida nesta sessão. É inferido do fator "up-front disclosure" do NN/g.

## 5. Padrões que mais servem ao Noden (por impacto e esforço)

### Takeaway
Ordem recomendada, combinando impacto (lacuna de confiança que fecha) e esforço (o Noden é solo e não tem depoimentos):

### Cited Findings (base de cada recomendação)
1. **Política de privacidade e bloco "seus dados são seus" (export e LGPD).** Impacto alto, esforço baixo. Base: o fator up-front disclosure do NN/g, as mensagens de privacidade e exportação de Obsidian, Capacities ("Export everything. Always.") e Anytype, e o encerramento do Mem — [NN/g](https://nngroup.com/articles/trustworthy-design/); [Capacities](https://capacities.io); [Mem](https://get.mem.ai)
2. **Seção "Quem faz o Noden": nota do fundador com foto, nome, cidade e motivo de origem em 1 ou 2 frases, mais um e-mail direto.** Impacto alto, esforço baixo. Base: "Who makes Obsidian?" e a origem de Erica em uma frase, e "We're an indie team" do Reflect — [Obsidian About](https://obsidian.md/about); [Reflect](https://reflect.app)
3. **Changelog público com datas, linkado no menu ou rodapé, mais uma linha na FAQ sobre o ritmo de atualização.** Impacto médio-alto, esforço baixo a médio. Base: Obsidian, Notion e Reflect no menu, e a FAQ do Anytype ("once per month") — [Obsidian](https://obsidian.md); [Anytype FAQ](https://anytype.io/faq)
4. **Microtextos de redução de risco no CTA final** (ex.: "Grátis para começar · Sem cartão · Exporte quando quiser"). Impacto médio, esforço mínimo. Base: CTAs do Capacities, Craft e Tana — [Capacities](https://capacities.io); [Craft](https://www.craft.do)
5. **3 a 5 depoimentos reais por persona, atribuídos por ofício e canal** ("Mecânico, via WhatsApp"), colocados dentro das abas e perto do CTA. Impacto alto, esforço médio porque depende de coletar. Base: Capacities, Spiegel e CXL — [Capacities](https://capacities.io); [Spiegel](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)
6. **Link para comunidade ou canal de feedback** (grupo, Discord ou formulário "sugira uma função") e **roadmap simples** ("Em breve / Fazendo / Feito"). Impacto médio, esforço baixo a médio. Base: Obsidian, Heptabase e Anytype — [Obsidian](https://obsidian.md); [Heptabase](https://heptabase.com)
7. **Exemplos concretos dentro de cada aba de persona** (o que se guarda: matérias, contas, estoque, OS), no estilo dos tipos de objeto do Capacities e da lista de personagens do Craft. Impacto médio, esforço baixo — [Capacities](https://capacities.io); [Craft](https://www.craft.do)
8. **Diferencial local explícito** ("Feito no Brasil, em português, importa NF-e"), como o "Hosted in Europe" do Capacities. Impacto médio, esforço mínimo — [Capacities](https://capacities.io)

### Inferences
- Ampliar a FAQ com temas de confiança que hoje faltam: "Quem faz o Noden?", "E se o projeto parar? Posso exportar?", "Onde ficam meus dados / LGPD?", "Com que frequência sai atualização?" e "Como sugiro uma função?". A FAQ do Anytype cobre exatamente esses temas.
- Evitar contador de usuários, notas ou logos até existirem números reais e verificáveis.
- O CTA final pode seguir o padrão "pergunta ou benefício mais botão mais 3 microgarantias" (Capacities: "Ready to think clearly?").

### Gaps
- Sem dados de tráfego ou conversão do próprio Noden, então a ordem de impacto é qualitativa.
