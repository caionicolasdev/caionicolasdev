# How note-taking / second-brain apps present AI on their landing pages (Dec 2026)

Method: I fetched raw HTML with curl on 2026-12-12 and turned it into text. That means I saw copy and DOM structure but not animations or runtime JS rendering. Pages fetched: notion.com, notion.com/product/ai, notion.com/pricing, notion.com/help/notion-ai-security-practices, obsidian.md (+ /about, /pricing), heptabase.com (+ /pricing), capacities.io (+ /pricing, /product/ai), reflect.app (+ /privacy; /pricing returned 404), craft.do (+ /pricing, /imagine), anytype.io (+ /pricing, /faq), tana.inc (+ /pricing), logseq.com (JS-only shell, meta tags only), get.mem.ai (+ /pricing).
Could not fetch: outliner.tana.inc (blocked by the session's network allowlist), betanews.com and blog.anytype.io (blocked, so I relied on search snippets only), craft.do/features/ai (404), obsidian.md/manifesto (404). Logseq's homepage body is rendered client-side, so only the `<title>`/meta copy was visible.

**Landscape changes as of Dec 2026 that the report writer must know:**
- **Mem is shutting down.** Its homepage says "Mem is shutting down on January 15, 2027." Notes become read-only on December 18, 2026, and new paid subscriptions have stopped. It is no longer a usable AI reference. — [get.mem.ai](https://get.mem.ai), [get.mem.ai/pricing](https://get.mem.ai/pricing)
- **tana.inc is now a different product.** The page says: "This is Tana, an agentic meeting platform where AI agents do real work during native video calls. It is a separate product from Tana Outliner, the company's note-taking outliner (Supertags, nodes) at https://outliner.tana.inc." — [tana.inc](https://tana.inc). I could not fetch the Outliner site.
- **Reflect relaunched as "Reflect Open".** It is an open-source, local-Markdown app that is free on Mac, with optional AI that runs on the user's own API key. The old product is now called "Reflect Classic". — [reflect.app](https://reflect.app)

---

## 1. How do the strongest sites make AI feel concrete (task examples, prompts, before/after)?

### Takeaway
The most convincing pages (Capacities Pro, Tana, Notion AI, Heptabase) skip abstract claims. They show **realistic chat transcripts grounded in the user's own objects**: a project page, a person, a PDF. The transcripts include a user prompt, visible tool steps ("Read…", "Searched…", "Created…"), and a short, specific answer that changes something on the page. Capability lists are written as verbs on the user's own data ("Ask about what you wrote", "Fill in the details", "Let it make the edits"), not as model features.

### Cited Findings
**Capacities (capacities.io/product/ai): the closest analogue to Noden**
- Hero: "Your notes, put to work." Subhead: "Ask an AI that reads your notes, in Capacities or in ChatGPT and Claude. Plan tasks and meetings on the pages they belong to." — [Capacities Pro](https://capacities.io/product/ai)
- The hero mockup is a fake project page ("Spring Launch", lead "Lena Brandt", tasks with statuses, sources "Market research.pdf – Analyzed"). Beside it is an "AI chat · Reading this page" panel. The user asks "What's still blocking the launch?" and the answer is built from that page's data: "Two things. The photographer isn't booked yet, and Lena needs the revised timeline before Friday's board call." A second step shows Claude with "Capacities connected": "Add 'draft the press list' to my launch project." → "Created a task in Spring Launch". — [Capacities Pro](https://capacities.io/product/ai)
- Positioning against generic chatbots: "AI that starts from what you know. Not a blank chatbot. The AI chat reads the page you are on, searches the rest of your space, and can make changes with you." — [Capacities Pro](https://capacities.io/product/ai)
- Four capability cards: "Ask about what you wrote… Save a good answer as a new note in one click"; "Fill in the details. Create a book and AI fills in the author, genre, year, and a summary"; "Let it make the edits. Ask the chat to create objects, change properties, or update a table. Turn on Auto-approve for long sessions, or review each change"; "Pick your model". — [Capacities Pro](https://capacities.io/product/ai)
- Before/after demo on a "Claude Monet" person object: the user asks "Fill in his properties from this note." → "Filled 3 properties. Done. Born, Movement, and Known for now come from your note." The answer points back to the source note. — [Capacities Pro](https://capacities.io/product/ai)
- Four connector transcripts show realistic everyday prompts with step logs: "Turn my kitchen notes into a project in Capacities, with the next steps as tasks" → "Read Kitchen ideas / Read Call with the plumber / Created Renovate Kitchen / Added 3 tasks". Others: "What did Maya and I decide about pricing in our last calls?", "Save this sourdough recipe…". — [Capacities Pro](https://capacities.io/product/ai)
- Receipt OCR is listed explicitly: "Snap a whiteboard, a receipt, or a page of handwriting. Click Analyze and Capacities reads it… A title, a description, and a category like diagram or receipt, filled in for you." — [Capacities Pro](https://capacities.io/product/ai)
- Audio: "One click for a transcript and a summary. No prompt to write." — [Capacities Pro](https://capacities.io/product/ai)
- Format: the chat mockups are real HTML text in the DOM, not video. I found no `<video>`, mp4 or YouTube embeds on the page (my static check; any animation may come from JS I could not observe). — [Capacities Pro](https://capacities.io/product/ai)

**Notion (homepage + /product/ai)**
- The homepage headline is entirely agent-framed: "A shared brain for your team and agents. Notion turns your team's knowledge into the context your AI is missing." Supporting copy: "Make any agent smarter. ChatGPT, Claude, Cursor… they all share your context" and "With Notion MCP, you decide what agents can and can't do. All while spending up to 91% fewer tokens." — [notion.com](https://www.notion.com)
- AI page headline: "Meet your 24/7 AI team. Infinite minds, built for teamwork. Answer questions, prioritize tasks, and write reports—all while you sleep." Tabs: Agents, Enterprise search, AI Meeting Notes, Admin controls. — [Notion AI](https://www.notion.com/product/ai)
- Demonstration: the AI page has about 5 autoplay `<video>` elements (Contentful-hosted mp4s, e.g. "Enterprise Search 16:10"). It also links to use-case pages ("Onboard a new hire →", "Go from brainstorm to roadmap →", "Automate weekly reporting →", "Triage product feedback →"). — [Notion AI](https://www.notion.com/product/ai)
- Its capability list in the FAQ: Notion Agent "to take on entire tasks… create and edit pages and databases", Custom Agents, Enterprise Search, AI Meeting Notes, Research Mode, AI blocks for writing, Autofill to "auto-populate properties" of databases, and formula writing. — [Notion AI](https://www.notion.com/product/ai)
- The homepage mock sidebars show named agents per team ("Release notes writer", "Feedback triage", "Docs drift checker", "Bug repro builder"), so agents read as concrete jobs. — [notion.com](https://www.notion.com)

**Heptabase**
- Headline frames AI by contrast: "AI gives you answers. Heptabase builds your worldview." — [heptabase.com](https://heptabase.com)
- Concrete AI verbs tied to sources: "Break any source into cards, by hand or with AI, then read deeper through every citation"; "AI Tutor turns any goal into a personalized course →"; "Work with your knowledge in Claude Code, ChatGPT, Codex or Grok Bot." A terminal mockup shows `api.heptabase.com/mcp Connected 65 tools search_by_semantic, read_pdf, create_object…`. — [heptabase.com](https://heptabase.com)
- I found no video files in the static HTML. The demos are HTML mockups. — [heptabase.com](https://heptabase.com)

**Tana (meeting product)**
- Transcript-style mockups are very concrete: "Maya's Claude: Pull this week's signups from Amplitude and update the Q4 forecast sheet? [Yes] [Not now] … Done. Signups are up 12% on last week… Sheet updated." Each suggestion has a Yes/Not now approval chip. The page has about 7 `<video>` elements. — [tana.inc](https://tana.inc)
- A 3-step "How it works" section: "Connect your favorite agents… Join meetings as usual… Your agents suggest work they can complete for you." — [tana.inc](https://tana.inc)

**Reflect Open**
- AI is a single, modest section titled "Optional AI. Notes with an AI assistant. Find answers with links to your notes, summarize text, and improve your writing." It includes a small interactive widget ("Click to see magic", "Ask anything to AI…", with Re-run / Insert / Copy / Replace buttons and shortcuts). The capability grid reads: "Transcribe voice notes with your transcription provider", "Ask your notes – Answers linked to source notes", "List key takeaways and action items from your meeting notes", "Fix grammar, spelling, and improve your writing", "Save your own custom prompts". — [reflect.app](https://reflect.app)

**Craft**
- The homepage has almost no AI copy: just a "Write with AI" nav item and an "Imagine" section about MCP/API ("MCP connections: Claude, ChatGPT, Claude Code, Devin Desktop, Cursor…"). The Imagine page is a gallery of community-built examples ("Track books and capture quotes with Claude or ChatGPT via MCP", "AI-powered dream journal… Built with Craft API and Lovable", "Talk through ideas on a walk with ChatGPT — they land organized in Craft"). — [craft.do](https://www.craft.do), [craft.do/imagine](https://www.craft.do/imagine)

### Inferences
- The strongest demos share one structure: **the user's own data, a natural-language request, visible steps, a short answer that cites or changes that data.** Capacities' "Reading this page" label and Tana's Yes/Not now approval chips are the two micro-patterns that most directly build both concreteness and trust.
- Noden's current "Simulação" chat that answers from the hero demo's data already follows the Capacities pattern. That validates the approach. The gap is mostly in showing tool steps (Lida a página…, Criada subpágina…), before/after state, and approval.
- Video is used mainly by enterprise-scale players (Notion, Tana). Indie and mid-size apps (Capacities, Heptabase, Reflect) use HTML mockups, which are lighter, translatable, and accessible.

### Gaps
- I could not observe animation timing or interactivity in any page (static fetch only). Whether the Capacities and Heptabase mockups animate is unverified.
- I did not see the content of Notion's videos.

---

## 2. How do they handle trust: what is sent, training opt-outs, local/private AI claims?

### Takeaway
There are two trust idioms. **Hosted-AI vendors** (Notion, Tana, Capacities-adjacent) show a badge row: "No training on your data", SOC 2, GDPR, retention windows. Notion goes furthest, with named retention terms and a long help page. **Local-first and BYO-key apps** (Reflect, Obsidian, Anytype, Logseq) state plainly where requests go ("Requests go directly to your provider") and what is excluded ("Notes marked private are excluded from AI note access"), or make "no AI by default" the trust claim.

### Cited Findings
- **Notion AI page trust grid:** "No training on your data – We have contractual agreements with our AI subprocessors that prohibit the use of customer data to train their models"; "Secure encryption – When you use Notion AI, your data is encrypted in-transit using TLS 1.2 or greater"; "Zero data retention for Enterprise – No data is stored with LLM providers. 30 day retention for non-Enterprise"; "HIPAA compliant for Enterprise"; "Custom permissions – You're in control of what Notion AI can see and do." — [Notion AI](https://www.notion.com/product/ai)
- Notion FAQ: "Notion AI will not use your data to train our models unless you opt in to a request to share your data. Any information used to power Notion AI will be shared with AI subprocessors for the sole purpose of providing you with the Notion AI features." — [Notion AI](https://www.notion.com/product/ai)
- Notion help page detail: "Most models we use offer zero data retention (ZDR)… A small number of models don't offer zero data retention… These models are off by default and the workspace owner must opt in." Also: "Notion generates an embedding for each page using zero-retention LLMs… stored in a vector database (currently Turbopuffer)", and "Embeddings are deleted within 60 days of the page or workspace being deleted." — [Notion AI security practices](https://www.notion.com/help/notion-ai-security-practices)
- **Tana:** badge row "SOC 2 Type 2 · GDPR compliant · HIPAA, expected Q1 2027 · EU hosting available · SSO · No training on your data". Expanded: "No training on your data. Not our models, not anyone's. DPAs, EU hosting of your data, and EU or US inference on request." Also "Private by default, easy to share" and "Take the data with you. MCP server, public API, export everything." — [tana.inc](https://tana.inc)
- **Capacities:** the trust messaging around AI is about scope and reversibility, not certifications: "You stay in control. Each connection reaches only the space you pick. Remove it any time in Settings, and undo any change with version history." Edits can be reviewed one by one or set to "Auto-approve". Media analysis "runs when you click Analyze. It needs AI turned on." — [Capacities Pro](https://capacities.io/product/ai)
- **Reflect Open:** "Connect your own API key to get started. Requests go directly to your provider." Privacy section: "Local files. Your notes live in a folder you choose. Notes marked private are excluded from AI note access." — [reflect.app](https://reflect.app)
- The Reflect privacy policy (apparently written for the hosted Classic product) states: "If you use the AI feature than we will send text you explicitly select and transform, or search results you explicitly select to OpenAI's API, Anthropic's API, or Google's API. This is also not associated with your account." It also says the contents of notes are "end-to-end encrypted so no plaintext ever reaches our servers." — [Reflect privacy](https://reflect.app/privacy). Note: this policy may predate Reflect Open's BYO-key model. I could not confirm which product it covers.
- **Obsidian:** the homepage has no AI mention at all. The trust claim is the whole pitch: "Your thoughts are yours. Obsidian stores notes privately on your device, so you can access them quickly, even offline. No one else can read them, not even us." — [obsidian.md](https://obsidian.md). Secondary reporting says Obsidian announced AI agent connectors in Nov 2025 but has "no official AI features", and users "can stay completely AI-free by default". — [BetaNews via search snippet](https://betanews.com/article/obsidian-ai-agent-connectors/) (not fetched directly). The CEO stresses data ownership and caution on AI. — [letsdatascience summary](https://letsdatascience.com/news/obsidian-ceo-emphasizes-local-markdown-note-taking-09f53529) (secondary)
- **Anytype:** the homepage and FAQ have no AI copy. Privacy is framed as "Local, on-device encryption. Only you have encryption keys" and "Nobody can see what's in your vault, except for you." — [anytype.io](https://anytype.io). Search snippets say Anytype's Feb 2026 community update states it wants users to choose "no AI, local AI, cloud AI, or a hybrid stack". — [Anytype blog, via search snippet](https://blog.anytype.io/february-community-update-2026/) (not fetched; unverified). The community forum has threads asking to turn AI "off completely". — [Anytype community](https://community.anytype.io/t/please-give-us-a-way-to-turn-ai-integration-off-completely-if-youre-going-to-add-it/29608)
- **Logseq:** the title/meta is "Logseq: A privacy-first, open-source knowledge base". I saw no AI on the homepage (body is JS-rendered). — [logseq.com](https://logseq.com)

### Inferences
- For a BYO-key app, the most credible trust copy is **routing plus scope**: (1) the request goes straight from the device to the provider, (2) exactly what is sent (Noden: the open page plus the page tree, never the whole vault), (3) what can be excluded, (4) the provider's own policy applies. Reflect does this in two sentences.
- "No training on your data" claims belong to vendors who hold contracts with AI subprocessors. A BYO-key app cannot honestly make that promise itself. It should instead point to the provider's API terms (and note that API terms generally differ from consumer chat apps). That needs verification per provider before publishing.
- Opt-in/off-by-default is itself a trust signal in the local-first segment (Obsidian, Anytype community sentiment). Noden's "AI opcional, desligada por padrão" should be stated outright.

### Gaps
- I could not verify Anytype's official AI wording (blog blocked) or Obsidian's own statement on connectors (BetaNews blocked).
- I did not fetch Capacities' or Craft's AI privacy help pages, so I don't know which providers they disclose for hosted AI or their retention terms.

---

## 3. How do BYO-key or local-first apps talk about AI cost and control?

### Takeaway
Pricing models split three ways. (a) **Bundled credits in paid plans** (Notion, Heptabase, Craft, Tana, Capacities), often with tiered "budgets" and top-ups. (b) **"Use the AI you already pay for"** via MCP connectors (Capacities, Heptabase, Craft, Notion, Tana), framed as a cost advantage. (c) **Pure BYO key, billed by the provider** (Reflect Open; Obsidian and Logseq through community plugins). Reflect is the only fetched homepage that states the BYO-key billing message outright, and it repeats it twice.

### Cited Findings
- **Reflect Open (BYO key):** "Connect your own API key to get started. Requests go directly to your provider. AI usage is billed separately by your provider." It is repeated in the pricing block: "Optional AI requires your own API key. Provider charges are separate." The app is "Free on Mac. Paid subscription on iPhone and iPad." — [reflect.app](https://reflect.app)
- **Capacities (bundled budget + connectors):** "No. Every AI feature and every model is part of Pro, with a monthly AI budget for trying things out and light use." Pro is $9.99/mo billed yearly. The "Plus" AI add-on is $8.33/mo billed annually: "Much larger monthly AI budget… Top up anytime for intensive months, no ceiling." On connectors: "Runs on your AI plan, not your Pro budget. Chats in ChatGPT or Claude use the plan you already pay for there. They do not spend the AI budget that comes with Pro." — [Capacities pricing](https://capacities.io/pricing), [Capacities Pro](https://capacities.io/product/ai)
- **Heptabase (credits by tier, model gating):** Pro $8.99/mo: "Plugin (ChatGPT, Claude, Grok Bot) · MCP & CLI · AI agent (Gemini models only) · 100 AI credits/month". Premium $17.99: "Unlimited Q&A with basic AI models · AI agent (GPT, Claude, Gemini) · AI tutor · 1,800 AI credits/month". Premium+ $53.99: "33% discount for AI credits · 8,100 AI credits/month". — [Heptabase pricing](https://heptabase.com/pricing)
- **Notion (credits, model choice split):** Business and Enterprise seats get "1,500 Standard credits / month" ("Used for work where Notion picks the model, like Notion Agent on Auto") and "500 Select credits / month" ("Used for work where you pick the model, plus Custom Agents you own"). Admins can buy extra Notion credits. The Free plan has only a "Trial of Notion AI". Also: "your access to AI features can be temporarily reduced depending on your usage." — [Notion pricing](https://www.notion.com/pricing), [Notion AI](https://www.notion.com/product/ai)
- **Craft (opaque "sessions"):** Free: "AI Models: Core, Fast" with "~20 lifetime" AI sessions. Paid tiers list "~250–500 / yr", "~500–1,000 / yr", "~1,500–3,000 / yr". "AI max model" is on Plus ($8/mo, or $6 annual). — [Craft pricing](https://www.craft.do/pricing)
- **Tana:** the free tier gives "Enough AI for basic search and usage" and lets you "Bring 1 external agent per person: Claude, ChatGPT, Lovable". Pro is $15/member/mo with "20x the AI credits of Free". "You can top up AI credits with custom amounts… Purchased credits never expire." — [Tana pricing](https://tana.inc/pricing)
- **Obsidian:** no AI on its pricing page. AI comes only through community plugins and the agent connectors reported for Nov 2025. — [obsidian.md/pricing](https://obsidian.md/pricing); [BetaNews via search](https://betanews.com/article/obsidian-ai-agent-connectors/)
- **Logseq:** AI exists only through community plugins that need the user's OpenAI key (or an OpenAI-compatible endpoint) entered in plugin settings. — [logseq-plugin-gpt3-openai README](https://github.com/briansunter/logseq-plugin-gpt3-openai)
- **Anytype:** the pricing page tiers are based on ANY ID length ($4/$8/$16 per month) and have no AI line items. — [anytype.io/pricing](https://anytype.io/pricing)

**Models/providers named on pages:**
- Capacities: "Recent models from OpenAI, Anthropic, Google, and xAI are all in Pro." Connectors: "ChatGPT, Claude, Le Chat, Grok, Cursor". — [Capacities Pro](https://capacities.io/product/ai)
- Heptabase: GPT, Claude, Gemini (in-app). ChatGPT, Claude, Claude Code, Codex, "Grok Bot" (plugin). — [Heptabase pricing](https://heptabase.com/pricing)
- Notion: names no in-app model on the AI page beyond "Model agnostic – Switch any workflow to a different model or provider". The homepage names ChatGPT, Claude, Cursor as external agents. — [Notion AI](https://www.notion.com/product/ai)
- Tana: "latest Claude, Gemini, and OpenAI models". Agents: Claude, ChatGPT, Lovable, Ari, "Gemini, coming soon", "Grok, coming soon". — [Tana pricing](https://tana.inc/pricing)
- Craft: in-house tier names "Core, Fast, Max" with no provider named. MCP lists Claude, ChatGPT, Cursor, etc. — [Craft pricing](https://www.craft.do/pricing)
- Reflect Open: names no provider on the homepage. The privacy policy names OpenAI, Anthropic, Google. — [reflect.app](https://reflect.app), [Reflect privacy](https://reflect.app/privacy)

### Inferences
- Reflect Open is the single best structural reference for Noden. It is local files, open/free, and has "Optional AI" with BYO key, with cost and routing stated in two short, honest sentences placed both in the feature section and next to pricing.
- Bundled-AI competitors spend a lot of copy explaining credits and budgets (Notion's FAQ has three credit questions). Noden can make the absence of this a feature: "sem créditos, sem cota, sem plano de IA — você paga direto ao provedor que escolher". Avoid implying the AI is "free", because the provider still bills.
- The "use the AI you already pay for" framing (Capacities, Heptabase) is now mainstream. Noden's provider list (Gemini, OpenAI, Claude, OpenRouter) fits the same expectation, and OpenRouter can be described as access to many models with one key.

### Gaps
- I found no fetched page showing a cost estimate per typical task (e.g., "summarizing a page costs ~R$0,01"). Nobody does this on the landing pages I saw.
- I could not see Logseq's or Obsidian's own wording on cost because neither has first-party AI copy.

---

## 4. Which 5–8 AI-presentation patterns fit Noden best, and what should Noden avoid?

### Takeaway
Noden should copy the **Capacities demo grammar** (chat grounded in the visible page, step log, before/after) and the **Reflect honesty grammar** (optional, BYO key, direct-to-provider, billed by provider). It should avoid Notion-style agent and enterprise vocabulary, certification badges it cannot claim, and vague "magic".

### Cited Findings (evidence for each pattern)
1. **Chat docked beside a page, labeled with what it is reading.** Capacities: "AI chat · Reading this page". — [Capacities Pro](https://capacities.io/product/ai)
2. **Step log inside the answer** ("Read X / Searched Y / Created Z / Added 3 tasks"). — [Capacities Pro](https://capacities.io/product/ai)
3. **Approve/undo controls.** Tana's "Yes / Not now". Capacities' "review each change" vs "Auto-approve" and "undo any change with version history". — [tana.inc](https://tana.inc), [Capacities Pro](https://capacities.io/product/ai)
4. **Verb-first capability cards on the user's own data** ("Ask about what you wrote", "Fill in the details", "Let it make the edits"). Reflect's 5-item grid. — [Capacities Pro](https://capacities.io/product/ai), [reflect.app](https://reflect.app)
5. **Before/after property fill** (Monet "Filled 3 properties… now come from your note"). — [Capacities Pro](https://capacities.io/product/ai)
6. **Receipt/photo OCR as a named everyday example.** Capacities: "Snap a whiteboard, a receipt… category like diagram or receipt, filled in for you." — [Capacities Pro](https://capacities.io/product/ai)
7. **Two-sentence BYO-key disclosure repeated next to pricing.** Reflect: "Requests go directly to your provider. AI usage is billed separately by your provider." — [reflect.app](https://reflect.app)
8. **Contrast headline that puts the user's thinking first.** Heptabase: "AI gives you answers. Heptabase builds your worldview." Capacities: "Not a blank chatbot." — [heptabase.com](https://heptabase.com), [Capacities Pro](https://capacities.io/product/ai)

### Inferences (recommendations for Noden)
- **Recommended patterns:**
  1. Keep the scripted chat but render it as a **step log tied to the hero demo**. For example: "Li a página *Gastos de novembro* e 3 subpáginas → Preenchi 12 linhas da tabela → Criei a subpágina *Resumo*." Show the table before and after.
  2. Add a **"Lendo: [nome da página] + árvore de páginas" chip** on the chat. It demonstrates scope and doubles as privacy disclosure.
  3. Add **approval chips** ("Aplicar" / "Agora não") and mention undo. This signals the user stays in control.
  4. Use a **nota fiscal photo → filled finance table** demo as Noden's signature before/after. It is uniquely Brazilian and concrete, and none of the competitors show finance-specific OCR into a ledger (Capacities only categorizes receipts).
  5. Show a **6-card verb grid** in Portuguese: Resumir, Reorganizar, Preencher tabelas, Criar subpáginas, Conectar páginas, Ler nota fiscal.
  6. Add a **Reflect-style disclosure block, repeated in Planos**: "A IA é opcional e usa a sua chave (Gemini, OpenAI, Claude ou OpenRouter). O pedido vai do seu dispositivo direto ao provedor; o provedor cobra você. Nenhum plano do Noden inclui ou revende IA." Name providers with logos or text, as Capacities and Tana do.
  7. Write a **"O que é enviado" micro-FAQ**: only the open page and the page tree. Nothing is sent unless you ask, and the AI is off by default. Link to each provider's data policy rather than making training claims on their behalf.
  8. Keep the **"Simulação" label**. Honest labeling matches the local-first audience's skepticism. No competitor I saw labels mockups, but none of them claims they are live either.
- **Avoid:**
  - Agent and team jargon ("AI team", "24/7 agents", "infinite minds"). That is Notion's B2B framing and doesn't fit a personal, offline-first PT-BR app.
  - Certification-style badges ("No training on your data", SOC 2, ZDR), because with BYO key these are the provider's terms, not Noden's.
  - Credit/quota language, or calling the AI "grátis".
  - "Click to see magic"-style vagueness. Reflect uses it, but it is weaker than showing a concrete prompt.
  - Making AI the hero headline. Obsidian, Anytype and Logseq show the local-first audience responds to "seus dados são seus" first. AI works best as a section below the core value (Reflect's placement).
  - Heavy autoplay video. HTML mockups are lighter, localizable, and consistent with the existing hero demo.

### Gaps
- I have no conversion data showing which pattern performs best. The recommendations rest on observed practice, not A/B evidence.
- Tana Outliner's current AI presentation was not reviewed because the host was blocked.
