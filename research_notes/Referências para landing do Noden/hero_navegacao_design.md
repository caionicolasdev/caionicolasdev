# Hero, page flow, navigation and visual design of note-taking / second-brain landing pages (fetched 2026-12-12)

Method: each homepage was fetched directly with curl (desktop Windows Chrome user agent) on 2026-12-12 and parsed to text (headings, paragraphs, links, buttons, video tags). Quotes below are exact strings from the fetched HTML unless marked *(paraphrase)*. Limits:
- **Logseq** (logseq.com) is a client-rendered SPA: the HTML is an empty `<div id="root">`. Copy was taken from strings in its JS bundle (`index.de4d590a.js`), so order and layout are approximate.
- **Anytype** returned server HTML, but parsing was partial. Text was pulled with a regex, so section order is approximate.
- **Tana Outliner** (outliner.tana.inc, the old notes product) was **blocked by the session proxy (HTTP 403)** and could not be read.
- **Visual style**: no screenshots were rendered. Light/dark, colors and fonts come from markup: `theme-color` meta tags, Tailwind `bg-*` classes, `@font-face`/woff2 file names and inline `font-family`. Treat these as indicators, not verified visuals.
- **Market changes:** Mem is shutting down, and tana.inc now sells a meeting product instead of notes (details in Q1).

---

## Q1. Exact headline, subheadline, CTA wording and friction-reducing microcopy

### Takeaway
Hero copy follows one pattern: a short 2-5 word promise ("Sharpen your thinking.", "Think better with Reflect", "A studio for your mind"), a one-line plain description, one main download/sign-up CTA, and a weaker secondary link. The best friction-reducers are short facts about price and platform placed right under the CTA ("Free on Mac. Paid subscription on iPhone and iPad.", "Free forever plan / No credit card required / Full export anytime", "14-day free trial · No credit card required"). Some sites also put social proof there ("Trusted by 50,000+ active knowledge workers").

### Cited Findings

**Notion** — [notion.com](https://www.notion.com/)
- `<title>`: "A shared brain for your team and agents | Notion". H1: "A shared brain for your team and agents." Sub: "Notion turns your team's knowledge into the context your AI is missing." — [Notion](https://www.notion.com/)
- Primary CTA "Get Notion free"; secondary "Request a demo". The header also has "Try Notion", "Download", "Request a demo" and "Log in". The same pair, "Get Notion free" + "Request a demo", repeats in the closing band "Join the new way of working." — [Notion](https://www.notion.com/)
- No price or card microcopy found under the hero CTA. "free" is built into the button label itself. — [Notion](https://www.notion.com/)

**Obsidian** — [obsidian.md](https://obsidian.md/)
- H1: "Sharpen your thinking." Sub: "The free and flexible app for your private thoughts." (also the meta description) — [Obsidian](https://obsidian.md/)
- Primary CTA is OS-specific: "Get Obsidian for Windows" (served to a Windows UA), plus secondary "More platforms". Later on the page: "Download now", and a closing "Get Obsidian" under H2 "It's your time to shine." — [Obsidian](https://obsidian.md/)
- Friction-reducer: "free" and "private" sit in the subheadline itself, with no separate microcopy line. — [Obsidian](https://obsidian.md/)

**Heptabase** — [heptabase.com](https://heptabase.com/)
- H1: "AI gives you answers. Heptabase builds your worldview." Sub: "An intelligent visual knowledge base for anyone who wants to understand and create knowledge, not just collect it." — [Heptabase](https://heptabase.com/)
- Hero CTA text includes "Get started on mobile" and "Start your 7-day trial". These look like responsive variants of one button. Header: "Download", "Pricing", "Log in", "Get started". Below the CTA: "Backed by top-tier investors". — [Heptabase](https://heptabase.com/)

**Capacities** — [capacities.io](https://capacities.io/)
- Eyebrow: "A studio for your mind". H1 (animated word rotation): "A home for all your ideas, projects, daily notes, tasks, research, voice notes, thoughts and trips." Sub: "Capacities turns your ideas into connected objects, not files buried in folders. Link anything to anything, and find what you need the moment you need it." — [Capacities](https://capacities.io/)
- Primary CTA "Start Free"; secondary "Discover Product". Microcopy under it: "Trusted by 50,000+ active knowledge workers · Featured in Fast Company". — [Capacities](https://capacities.io/)
- Closing CTA H2 "Ready to think clearly?", sub "Join thousands who stopped fighting their tools and started doing their best work.", and three bullets: "Free forever plan", "No credit card required", "Full export anytime". — [Capacities](https://capacities.io/)
- Meta description: "...Available free on Mac, Windows, Linux, iOS, and Android." — [Capacities](https://capacities.io/)

**Reflect** — [reflect.app](https://reflect.app/) (now marketing "Reflect Open")
- Announcement link above the hero: "Meet Reflect Open". Headline: "Think better with Reflect". Sub: "An open-source note-taking app with daily notes, backlinks, and local Markdown files." — [Reflect](https://reflect.app/)
- Primary CTA "Download for Mac"; secondary "Get the iPhone & iPad app". Microcopy: "Free on Mac. Paid subscription on iPhone and iPad." — [Reflect](https://reflect.app/)
- AI section copy, which closely matches Noden's model: "Connect your own API key to get started. Requests go directly to your provider. AI usage is billed separately by your provider." Download band: "Optional AI requires your own API key. Provider charges are separate." — [Reflect](https://reflect.app/)
- Closing: "Think better with Reflect" / "Never miss a note, idea or connection." / CTA "Download Reflect Open". — [Reflect](https://reflect.app/)

**Craft** — [craft.do](https://www.craft.do/)
- H1: "Your space for notes, tasks, and big ideas". The hero CTA (also in the header) is "Try Craft Free"; header also has "Log in". Next H2: "Craft isn't just for one thing, it's for your things." with tabs Docs / Tasks / Calendar / Whiteboards / Daily Notes. — [Craft](https://www.craft.do/)
- Closing: H2 "Let's get started", microcopy "Start for free. No credit card required.", buttons "Continue on web" and "Download on the App Store". — [Craft](https://www.craft.do/)
- Meta description: "A free notes and productivity app that follows you across all your devices. Premium features available." — [Craft](https://www.craft.do/)

**Anytype** — [anytype.io](https://anytype.io/)
- `<title>`/headline: "A safe haven for digital collaboration". Three pillars follow: "Private & Secure — Absolute data privacy and security. Everything in Anytype is owned and controlled by you, forever." / "Offline & Online — Inspiration doesn't need Wi-Fi. Deep in the mountains or off the grid, Anytype never stops working." / "Work & Play — Less organising, more creating..." — [Anytype](https://anytype.io/)
- CTA found: "Download" (header/hero), plus "Watch Chat Introduction" (video link). No price or card microcopy found in the parsed text. — [Anytype](https://anytype.io/)
- Offline claims, the closest match to Noden: "Offline account creation: control your keys, own your data", "No server, no gatekeeper: peer-to-peer sync on local networks", "Offline-first — Your vault lives on your device. No server means no lag." — [Anytype](https://anytype.io/)

**Tana** — [tana.inc](https://tana.inc/)
- The homepage now promotes a meeting product. Its own disclaimer says: "This is Tana, an agentic meeting platform ... It is a separate product from Tana Outliner, the company's note-taking outliner". — [Tana](https://tana.inc/)
- H1: "Bring your own agents into the meeting". Sub: "Your agents get the live transcript and screen shares while keeping their connectors, skills and memory..." CTA "Download Tana" + text link "or get started on web". — [Tana](https://tana.inc/)
- Trust strip right below the hero: "SOC 2 Type 2", "GDPR compliant", "HIPAA, expected Q1 2027", "EU hosting available", "SSO", "No training on your data". Mid-page CTA "Get started with Tana" with microcopy "14-day free trial · No credit card required". — [Tana](https://tana.inc/)

**Logseq** — [logseq.com](https://logseq.com/) (from the JS bundle)
- Title: "Logseq: A privacy-first, open-source knowledge base". Hero line: "Connect your notes, **increase understanding.**" (span + strong). Other hero-like blocks: "Today, everyone is a / knowledge worker.", "Logseq is the open toolbox for / workflows that deal with lots of information:" (Task Management, PDF Annotations, Flashcards), "Braindump everything into ... New ideas will pop up with time.", "Do all this without lock-in." — [Logseq JS bundle](https://logseq.com/index.de4d590a.js)
- Download section: "Download the apps." / "Collect your thoughts and get inspired." / "Your train-of-thought is waiting for you!". Buttons: "Download for Apple silicon", "Download for Intel chip", "Download on the App Store" (with a QR code image). — [Logseq JS bundle](https://logseq.com/index.de4d590a.js)

**Mem** — [get.mem.ai](https://get.mem.ai/)
- Title: "Mem | Take your notes with you". H1: "Mem is shutting down." (dated November 16, 2026). "Notes become read-only", then the shutdown on January 15, 2027. CTA "Move your notes →". **The marketing hero is gone, so it is not usable as a design reference.** The nav menu remains (Product: Workspace / Agent; Features; Use cases; "For" personas; Compare pages). — [Mem](https://get.mem.ai/)

### Inferences
- Platform-specific CTAs ("Get Obsidian for Windows", "Download for Mac") are common among indie/local-first apps. Cloud apps use "Get X free" / "Start Free" / "Try X Free".
- The microcopy that most directly reduces friction is a short price/platform/no-card fact. Capacities and Craft keep the full "No credit card" list for the closing CTA. Reflect and Tana place it right under the CTA.
- Reflect's BYO-key wording ("Requests go directly to your provider ... billed separately by your provider") is the closest existing template for explaining Noden's optional AI.

### Gaps
- Heptabase's hero button label varies with the user agent; the desktop label could not be confirmed.
- Tana Outliner's notes landing (outliner.tana.inc) was blocked (403).
- Anytype's exact hero CTA hierarchy (primary vs secondary) is unclear because the markup was partially parsed.

---

## Q2. Interactive demo vs screenshot vs video in the hero

### Takeaway
The trend is a **live, HTML-rendered app mock** instead of a flat screenshot. Notion, Obsidian, Capacities and Tana all build their hero visual from real DOM: sidebars, notes, backlinks, chat bubbles. Video is used mainly as a secondary "watch the film" or for animated product loops (Reflect, Tana, Notion). Only Obsidian's mock is fully content-rich and hand-explorable in the static HTML. No site found embeds a fully working editor in the hero. That makes Noden's interactive hero demo a point of difference.

### Cited Findings
- **Obsidian:** the hero contains a rendered vault: file tree ("Clippings", "Daily", "Ideas", "Evergreen notes"...), an open note "Writing is telepathy" with "1 backlink", "206 words", tags, and a "Graph of Writing is t..." pane. Further down, a live wiki-link autocomplete demo ("[[ I thin ]]" → "I think therefore I am"). — [Obsidian](https://obsidian.md/)
- **Notion:** a mock "New page" editor in the hero, then an animated "It all starts with an idea…" sequence with app icons (Finder, Safari, Notion, ChatGPT). Several fake Notion sidebars (teamspaces, agents) are rendered as DOM. A `<video>` with a "thinking" brain poster sits in the context section. — [Notion](https://www.notion.com/)
- **Capacities:** the hero visual is a tab switcher with buttons "Whiteboards / Projects / Daily notes / Tasks / PDFs / Audios / Graph / Trips". The next section offers "Watch the film" (video on demand). Later sections are DOM mocks of objects, backlinks, the "/" command menu and the daily note "@" mention. — [Capacities](https://capacities.io/)
- **Craft:** a tabbed visual (Docs / Tasks / Calendar / Whiteboards / Daily Notes) under the hero, then a carousel of real-user personas ("Tom, Podcaster..."). — [Craft](https://www.craft.do/)
- **Reflect:** `<video>` elements right after the hero CTA and in the closing band ("launch-film" poster). The AI section has an interactive button, "Click to see magic", with fake command buttons (Re-run, Insert, Copy, Replace ⌘↩). — [Reflect](https://reflect.app/)
- **Tana:** the hero is a simulated video call. Four `<video>` participant tiles (Maya, Erik, Ingrid, Daniel) play while scripted agent messages appear ("Pull this week's signups from Amplitude..." → "Done. Signups are up 12%..."). — [Tana](https://tana.inc/)
- **Heptabase:** the hero has no video tag. Feature sections use DOM mocks (whiteboard cards, PDF outline, MCP terminal "api.heptabase.com/mcp Connected 65 tools"). — [Heptabase](https://heptabase.com/)
- **Anytype:** a video link ("Watch Chat Introduction"). The rest is pillar copy with visuals; their type could not be determined. — [Anytype](https://anytype.io/)
- **Logseq:** the bundle shows animated slide-in headings (`ani-slide-in-from-bottom`) and a gradient-masked visual under the hero. Its exact type is unknown. — [Logseq JS bundle](https://logseq.com/index.de4d590a.js)

### Inferences
- The best references for Noden's hero are Obsidian (real vault plus graph in the hero) and Capacities (a tab switcher across content types). Noden can merge both: a working demo with tabs Notas / Planilhas / Agenda / Finanças / Cérebro.
- A "Watch the film" / short video works as a *secondary* option, not as the main hero.

### Gaps
- Without rendering, it could not be verified which mocks respond to clicks or typing beyond the explicit buttons.

---

## Q3. Typical section order, hero to footer

### Takeaway
The common sequence is **Header → Hero (+ proof strip) → "what is it" / core concept → 3-6 feature blocks (each with a mock) → integrations/AI → social proof (testimonials, numbers) → principles/trust/privacy → platforms/download → final CTA band → multi-column footer**. Indie apps (Capacities, Reflect, Obsidian) add a values/"indie team" block. Capacities alone runs a problem-agitation section.

### Cited Findings (section order as parsed)
- **Notion:** Hero (H1 + 2 CTAs + editor mock) → "It all starts with an idea…" animation → "Notion knows what your agents don't." (3 cards) → "All your context, in one place." (3 cards + video, "and hundreds more" integrations) → "The smartest teams already work this way." (customer workspaces, "How they work") → "Join the new way of working." CTA band → footer. — [Notion](https://www.notion.com/)
- **Obsidian:** Hero (H1, sub, OS CTA + "More platforms", vault mock) → "thousands of plugins" / "Download now" → "Spark ideas." (links demo, Canvas, Plugins) → "Sync securely." → "Publish instantly." → "It's your time to shine." + "Get Obsidian" → community cards (Discord, forum, developer docs) → footer. — [Obsidian](https://obsidian.md/)
- **Heptabase:** Hero → "Backed by top-tier investors" → Whiteboards → nested Databases → "Work with your knowledge in Claude Code, ChatGPT, Codex or Grok Bot" → "All the essentials, done right." (Block editor, Bi-directional links, Daily journals, Web Clipper, PDF annotation, Blazing fast, Offline access, Mobile ready, Real-time collaboration, MCP & CLI) → "Designed with the best methods for learning." (guides) → "Explore what people are making" (gallery) → footer. — [Heptabase](https://heptabase.com/)
- **Capacities:** Hero + proof line → content-type tabs → "Meet the studio for your mind." (film) → problem: "Your best thinking keeps slipping away" (3 pains + "It's not you. It's your tools.") → "What if your notes worked like your mind?" (folders vs objects) → "What changes when your tools finally work" (4 features) → "Do not just take our word for it" (Product Hunt 4.8 from 198 reviews, 50,000+ users, 10,000+ Discord, quotes) → "Why people switched from Notion and Obsidian" → "Three steps to a clearer mind" → "Loved by people who think for a living" (persona tabs) → "Built different. On purpose." (For you, Funded by users, Export everything, Hosted in Europe) → "Wherever you think." (computer/phone/tablet) → "Ready to think clearly?" CTA + bullets → footer. — [Capacities](https://capacities.io/)
- **Reflect:** Announcement pill → Hero + video → AI assistant (BYO key) → "Give your brain superpowers" (backlinks) → "Never lose information" (clipper) → "Local files" (privacy) → "Choose your device." → "Using Reflect Classic?" migration → "Loved by thinkers" (tweets) → "We're an indie team dotted across the globe" → Academy → closing CTA → footer with newsletter "Subscribe". — [Reflect](https://reflect.app/)
- **Craft:** Hero → "Craft isn't just for one thing" tabs → "How people use Craft" persona carousel → "From first thought to final form" (write) → "Imagine the possibilities..." (MCP/API integrations, community templates) → "Planning that doesn't feel like work" → "Structure That Adapts to Your Thinking" → "Make it unmistakably yours" → "Stay in the loop" (community) → "Let's get started" CTA → footer. — [Craft](https://www.craft.do/)
- **Anytype (approx.):** Hero "A safe haven for digital collaboration" → 3 pillars → "Enjoy true privacy" (encryption) → "Never lose access" (offline account creation, P2P sync) → "Trust, not believe" (self-host, open protocols) → "Compose beautifully" (editor, databases, templates, widgets; graph & database views) → "Think Fast" (offline-first, fast sync, native mobile) → "create your own piece of the web" → footer ("Made by Any — a Swiss association"). — [Anytype](https://anytype.io/)
- **Tana:** Hero + simulated call → trust strip → testimonial (Johan Brand, Co-founder of Kahoot!) → use-case tabs → "One source of truth..." → "No bot joins the call" → "How it works" (3 steps) → CTA "Get started with Tana" → security → "60+ languages" (Portuguese listed) → demo CTA → FAQ with "Ask your agent" (tana.inc/llms.txt) → closing → footer. — [Tana](https://tana.inc/)

### Inferences
- A "How it works in 3 steps" block (Capacities, Tana) and a final band that repeats the CTA with no-risk bullets show up across products. Both are cheap to add.
- An FAQ appears on Tana. Capacities links FAQ from the footer. For a Brazilian audience with questions about offline, price, sync and AI keys, an on-page FAQ is likely useful *(inference)*.

### Gaps
- Logseq's full section order could not be rebuilt from the minified bundle.

---

## Q4. Standard header navigation items and footer columns

### Takeaway
Headers are short: **logo, 3-5 items (Product/Features dropdown, Pricing, Download, Resources/Learn/Community), then Log in + one filled CTA on the right.** Footers use 4-6 columns, roughly **Product, Download/Platforms, Learn/Resources, Community, Company, Legal**, plus a language switcher and social icons.

### Cited Findings
- **Notion header:** Product, How to, Enterprise, Resources (dropdown: Notion for / Discover / Learn), Pricing, Request a demo, Download, Log in, "Try Notion". **Footer:** Product / Resources / Company / Notion for, a language selector with "Português (Brasil)", "Cookie settings", "© 2026 Notion Labs, Inc." — [Notion](https://www.notion.com/)
- **Obsidian header:** Download, Pricing, Sync, Publish, Enterprise, a language menu (includes Português (Brasil)), Community, Account. **Footer:** Get started / Obsidian / Learn / Resources / Community, social links (Discord, Twitter, Bluesky, Threads, Mastodon, YouTube, GitHub), language list. — [Obsidian](https://obsidian.md/)
- **Heptabase header:** Resources, Download, Pricing, Log in, "Get started", plus an App / Plugin toggle. **Footer:** Product / Download (Mac, Mac Apple Silicon, Windows, Linux, iOS, Android) / Resources / Company. — [Heptabase](https://heptabase.com/)
- **Capacities header:** Product, Learn, Use cases (mega-menus with descriptions), Download, Pricing, Sign In, "Get Started". **Footer:** Product / Learn / Use cases / Guides (SEO pages such as "Notion alternatives") / Company / Legal (Imprint). — [Capacities](https://capacities.io/)
- **Reflect header:** Product, Pricing, Company, Blog, Changelog, GitHub, "Log in to Classic", "Download". **Footer:** flat links (Features, Pricing, Changelog, GitHub, Our team, Our values, Blog, Downloads, Documentation, Privacy, Contact) + newsletter + legal. — [Reflect](https://reflect.app/)
- **Craft header:** Product, Imagine, Community, Pricing, Learn, Download, Log in, "Try Craft Free". **Footer:** Product / Community / Support / Company / Download (iPhone, iPad, Mac, Windows x64, Windows ARM64, Vision Pro, Android) + language + socials. — [Craft](https://www.craft.do/)
- **Anytype nav:** Download, Subscribe to updates, Anytype for Business, Use Cases, Pricing, FAQ, Community, Blog, Docs, Testimonials, GitHub. Footer grouping: "What / Why / Who" + legal. — [Anytype](https://anytype.io/)
- **Tana header:** Product, Agents, Solutions, Pricing, Download. **Footer:** collapsible Product / Company / Legal, a link to outliner.tana.inc, socials, email. — [Tana](https://tana.inc/)
- **Mem footer:** Quick Links / Community / Compare (Notion, Obsidian, Evernote, Apple Notes, OneNote) / Support. — [Mem](https://get.mem.ai/)

### Inferences
- A dedicated **Download** footer column listing every platform build (Heptabase, Craft) maps directly onto Noden's Web / Windows .exe / Android .apk / iPhone (add to home screen).
- **Compare / alternatives** pages (Capacities, Mem, Craft) work as SEO and switching aids. "Noden vs Notion / Obsidian" in PT-BR is low-cost acquisition *(inference)*.

### Gaps
- Whether these headers are sticky or transparent-over-hero could not be checked without rendering.

---

## Q5. Visual style (light/dark, accent, typography) and which 5-8 patterns fit Noden

### Takeaway
Most leading notes sites are **light-first**. Dark indicators show up in Reflect (`theme-color #080808`), Anytype (many `bg-black` sections) and Obsidian (dark app mock blocks). Typography is mostly modern grotesk sans with an occasional serif for display: Notion uses "DieGrotesk" + "NotionInter", Craft "Untitled Serif", Reflect "AeonikPro"/"Inter", Capacities "Inter". Craft's mint-green tints (`#9BD8A9`, `#8bc999`) and Heptabase's greens (`#75c33a`, `#1a7f37`) show green accents are in use, but no competitor found owns a dark + mint identity. That leaves the look open for Noden.

### Cited Findings
- Reflect: `<meta name="theme-color" content="#080808">`; fonts "AeonikPro", "Inter V". — [Reflect](https://reflect.app/)
- Notion: woff2 files "DieGrotesk-Var", "NotionInter-Regular/Medium/Bold". — [Notion](https://www.notion.com/)
- Craft: `font-family:"Untitled Serif"`; frequent `bg-white` (89) and `bg-black` (29); accent tints `#9BD8A9`, `#8bc999`, `#DBEDFE`. — [Craft](https://www.craft.do/)
- Capacities: `theme-color #ffffff`; "Inter-Regular/SemiBold" woff2; macOS window-dot colors (`#ff5f57`, `#febc2e`, `#28c840`) on app mocks. — [Capacities](https://capacities.io/)
- Heptabase: mostly `bg-white` (52 uses); greens `#75c33a`, `#1a7f37`; Georgia serif and monospace in mocks. — [Heptabase](https://heptabase.com/)
- Anytype: `theme-color #ffffff` but `bg-black` 17× vs `bg-white` 4×, i.e. many dark sections. — [Anytype](https://anytype.io/)
- Tana: `<html data-theme="light">`. — [Tana](https://tana.inc/)
- Obsidian: `bg-gray-900` and window-dot colors on its app mock (dark mock framed on the page). — [Obsidian](https://obsidian.md/)

### Inferences — patterns that fit Noden best (ranked)
1. **Facts under the CTA, in Portuguese.** Copy Reflect's "Free on Mac. Paid subscription on iPhone and iPad." and Capacities' three bullets. Example *(suggestion, not a quote)*: "Grátis, sem conta, em 1 aparelho · Funciona offline · Sync entre aparelhos é pago". Sources: [Reflect](https://reflect.app/), [Capacities](https://capacities.io/), [Craft](https://www.craft.do/).
2. **Platform-aware primary CTA + "Outras plataformas".** Obsidian's "Get Obsidian for Windows" + "More platforms" pattern maps to "Baixar para Windows" / "Baixar APK Android" / "Abrir no navegador", chosen by device. Add a footer **Download** column listing every build (Heptabase, Craft).
3. **Keep the interactive hero demo, but use tabs.** Follow Capacities' tab switcher and Obsidian's real-vault mock: tabs Notas · Planilhas · Agenda · Finanças · Cérebro, so a broad product reads clearly without a long hero sentence. Offer a short video only as a secondary link ("Ver em 60s").
4. **An offline/privacy pillar block like Anytype's** ("Offline & Online — Inspiration doesn't need Wi-Fi", "Offline account creation", "Your vault lives on your device") and Reflect's "Local files". Noden's no-account, offline-first model is its strongest point of difference and deserves its own section.
5. **A BYO-key AI section written like Reflect's** ("Connect your own API key ... Requests go directly to your provider ... billed separately by your provider"). Add provider logos (Gemini, OpenAI, Claude, OpenRouter). It is transparent and builds trust.
6. **"Como funciona em 3 passos" + a final CTA band with no-risk bullets** (Capacities "Three steps to a clearer mind"; Capacities/Craft/Tana closing bands).
7. **Indie/values block plus proof.** Capacities' "Built different. On purpose." (For you, Funded by users, Export everything) and Reflect's "We're an indie team" suit a solo/indie Brazilian product. Add Brazil-specific trust lines *(inference)*: data on the device, export anytime, PT-BR support, NF-e support for businesses.
8. **Short header + use-case/persona menu.** Logo · Recursos · Para quem (Pessoal / Negócio / Oficina) · Preços · Download · [Entrar] [Começar grátis]. Capacities' "Use cases" mega-menu and Craft's persona carousel show how to present the business, inventory/NF-e and car-workshop modules without crowding the hero.

Visual note *(inference)*: competitors lean light, so Noden's dark + mint already stands out. Pairing one grotesk sans (Inter/Geist-like, as Notion/Capacities/Reflect do) with mint used only for CTAs and graph highlights follows the restrained single-accent approach seen across these sites.

### Gaps
- Exact accent colors, hero background colors and dark-mode toggles were not confirmed visually (no rendering).
- No third-party design teardown articles were consulted. All findings come from primary homepage HTML.
- Obsidian's purple accent and dark homepage could not be confirmed from the fetched markup alone, so they are not claimed here.
