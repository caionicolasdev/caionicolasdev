# Pricing, downloads and privacy on note-taking / second-brain app sites (fetched 2026-12-12)

Method: live fetches of homepages, /pricing, /download and security/privacy pages, done on 2026-12-12 with WebFetch and with curl plus HTML-to-text extraction. Prices are quoted as the pages showed them to a US/English visitor.

Fetch status and market changes to flag:
- **Anytype**: the homepage and /pricing worked through curl, but WebFetch got only the page title. /download renders with JS, so I could not read it.
- **Logseq**: logseq.com renders with JS. I got only its meta tags, and there is no official pricing page.
- **Reflect**: /pricing returns 404. The product has pivoted (details below).
- **Tana**: tana.inc is now "an agentic meeting platform". The note app moved to outliner.tana.inc, which this session's network blocks.
- **Mem**: get.mem.ai now shows a shutdown notice (details below).
- **Signal**: signal.org (a reference for a side-loaded APK page) was blocked by the network.

---

## 1. Pricing structure: free tiers, paid tiers, trials, monthly vs yearly, prices on the homepage, sync as a paid add-on

### Takeaway
Obsidian is the clearest model for Noden. The app is "Free without limits", needs no sign-up, and Sync is sold as a separate add-on with its own page and prices ($4/$5 per month). Other patterns:
- **Prices on the homepage**: almost no site shows them. The homepage uses a "free" CTA and the prices live on /pricing. The exceptions are Obsidian's /sync landing ("Start syncing — $4 per month") and Reflect ("Free on Mac. Paid subscription on iPhone and iPad.").
- **Billing toggle**: Monthly/Yearly toggles with a "Save X%" label are universal.
- **Currency**: every site shows USD. Localization is handed to app stores or a merchant of record.

### Cited findings

**Obsidian (closest model)**
- **Homepage hero**: "Sharpen your thinking." / "The free and flexible app for your private thoughts."
- **Homepage cost claims**: the only one is "Free without limits.", placed next to "Download now". The homepage has a "Sync securely." section with no price; "Pricing" is just a nav link. — [obsidian.md](https://obsidian.md/)
- **Pricing page framing**: "Free without limits." and "No sign-up required." Sync and Publish are optional add-ons, and a commercial license is optional ("You are not _required_ to pay for a commercial license"). — [obsidian.md/pricing](https://obsidian.md/pricing)
- **Sync Standard**: $4 USD per user/month billed annually, or $5 billed monthly. 1 synced vault, 1 GB storage, 5 MB max file size, 1 month of version history. — [obsidian.md/sync](https://obsidian.md/sync)
- **Sync Plus**: labelled "Popular". $8 billed annually or $10 billed monthly. 10 vaults, 10 GB, 200 MB max file size, 12 months of history, upgradable to 100 GB. — [obsidian.md/sync](https://obsidian.md/sync)
- **Sync landing page**:
  - Hero: "All your notes, on all your devices. The simple and secure way to sync your notes across any device and OS." with a CTA "Start syncing $4 per month".
  - Feature blocks: E2E encryption (AES-256), version history, cross-platform, and "Work offline, sync later" ("When you're back online Sync merges changes for you").
  - Closing CTA: "Take control of your data".
  - Refund line: "get a refund within 7 days, no questions asked". — [obsidian.md/sync](https://obsidian.md/sync)
- **Other offers**:
  - Publish costs $8 billed annually or $10 billed monthly.
  - Catalyst is a $25 one-time supporter tier.
  - The Commercial license costs $50 per user per year.
  - Students, faculty and nonprofits get 40% off Sync and Publish.
  - There is no free trial; the safety net is the 7-day refund. — [obsidian.md/pricing](https://obsidian.md/pricing)

**Notion**
- **Plans**: Free $0 ("For individuals to organize personal projects and life"), Plus $10, Business $20 ("Recommended"), Enterprise custom.
- **Billing toggle**: "Pay monthly / Pay yearly — Save up to 20% with yearly".
- **Free limits**: 5 MB per upload, 512 MB total file storage, 7-day page history, 10 guests, and limited block storage.
- **AI**: Plus includes only a "Trial of Notion AI". — [notion.com/pricing](https://www.notion.com/pricing)
- **Homepage**: no prices. The CTAs are "Get Notion free" and "Request a demo". The language selector includes Português (Brasil). — [notion.com](https://www.notion.com)

**Capacities**
- **Free plan (Basic)**: "Free forever, for everybody." and "No credit card needed." Unlimited spaces and objects; media uploads limited to 5 GB total, then 100 MB per month.
- **Paid plans**: Pro is $9.99/month billed yearly (structured data lists $11.99 monthly and $119.88 yearly). Believer starts at $12.49/month billed yearly. The toggle reads "Save 16%".
- **Trial**: "Free Pro trial, no credit card."
- **Downgrade promise**: "Cancel anytime, keep your notes." — [capacities.io/pricing](https://capacities.io/pricing)
- **Homepage**: no prices. The CTAs are "Start Free" and "Trusted by 50,000+ active knowledge workers". — [capacities.io](https://capacities.io)

**Craft**
- **Plans**:
  - Starter (free): "A complete Craft experience, perfect for exploring."
  - Plus: struck-through $8.0, shown as $6.0/month.
  - Family: $11.2/month.
  - Team: $3.8 per member per month.
  - Education: free.
- **Free limits**: 1,500 blocks, 1 GB, 25 MB per upload, 7-day history, and about 20 lifetime AI sessions.
- **Offline and export on every plan, including Free**: "Offline access & editing", plus export to PDF, Markdown, .docx and PNG.
- **Currency**: the FAQ says "We set our prices in local currencies" and that prices "can vary by country". — [craft.do/pricing](https://www.craft.do/pricing)

**Heptabase**
- **No free tier.** The plans are Pro $8.99/month, Premium $17.99 and Premium+ $53.99. The toggle reads "Yearly (Save 25%)". — [heptabase.com/pricing](https://heptabase.com/pricing)
- **Trial**: the homepage CTA is "Start your 7-day trial". — [heptabase.com](https://heptabase.com)

**Anytype**
- **Plans**:
  - Free: 100 MB remote storage and 10 shared channels.
  - Plus: $4/month, 1 GB.
  - Pro: $8/month, 10 GB.
  - Ultra: $16/month, 100 GB.
  - The toggle reads "Monthly | Yearly -20%".
- **Guarantees**: "30-day money-back guarantee" on each plan.
- **Self-hosting**: self-hosters need no membership. A donation option is offered "with or without a membership".
- **Currency**: purchases through iOS or Android apps are "automatically adjusted to your local currency by the respective platform"; web and desktop purchases go through Stripe. — [anytype.io/pricing](https://anytype.io/pricing)
- **Paid tiers sell sync and storage, not features**: the free plan keeps all features and paid tiers add remote storage. Meta description: "Free to start." — [anytype.io](https://anytype.io/)

**Reflect (pivoted)**
- **New positioning**: "An open-source note-taking app with daily notes, backlinks, and local Markdown files."
- **Pricing on the homepage**: "Free on Mac. Paid subscription on iPhone and iPad." The device-chooser cards read "Mac — Free — No subscription required" and "iPhone & iPad — Paid subscription — See local pricing on the App Store."
- **Sync**: "Use iCloud Drive or Git."
- **AI**: "Connect your own API key… Requests go directly to your provider. AI usage is billed separately by your provider." — [reflect.app](https://reflect.app)

**Tana (pivoted)**
- tana.inc/pricing now covers the meeting product. Free is "$0 — Free forever"; Pro is $15 per member per month billed yearly ("Save 21%").
- The trial is "14 days free, no credit card".
- It does not price the Outliner note app. — [tana.inc/pricing](https://tana.inc/pricing)

**Mem**
- "Mem is shutting down on January 15, 2027."
- Notes become read-only on December 18, 2026.
- The site now centres on "Take your notes with you" export guidance. — [get.mem.ai](https://get.mem.ai)

**Logseq**
- Page title: "A privacy-first, open-source knowledge base". — [logseq.com](https://logseq.com)
- **Sync pricing is unclear.** Aggregators say Sync is tied to Open Collective backer tiers of $5 to $15/month, and that official general-availability pricing is unconfirmed. — [costbench](https://costbench.com/software/note-taking/logseq/); [aiproductivity.ai](https://aiproductivity.ai/pricing/logseq/) (secondary sources, unverified)

### Inferences
- **The add-on model is proven.** Obsidian (free app plus Sync), Anytype (free app plus remote storage) and Reflect (free desktop app plus paid mobile) all present payment as paying for infrastructure or convenience, never for "unlocking" your notes. That matches Noden exactly: free on one device, paid sync.
- **Free-plan framing words**: "Free without limits", "Free forever", "No sign-up required", "No credit card needed", and "Cancel anytime, keep your notes". The last one, and Craft's "documents remain accessible" after a downgrade, are reassurances Noden can state honestly, since local data persists.
- **Dedicated sync page**: Obsidian puts the actual price ("$4 per month") on a dedicated /sync landing page, not on the homepage. A starting price is always visible somewhere static, never loaded dynamically and possibly blank.
- **Currency localization**: none of the sites shows BRL on the web. Localization comes through app stores (Anytype, Reflect) or a merchant of record (Capacities uses Paddle; Craft uses local pricing). For a Brazilian app, showing a hard-coded R$ price plus a "from R$X/month" fallback would beat both the competitors and the current empty state.

### Gaps
- Exact yearly prices for Notion; whether Heptabase's displayed prices are yearly or monthly.
- Anytype's free-tier device limits; Logseq's official sync price.
- Obsidian's /pricing page in other locales (I could not test whether a PT-BR visitor sees BRL; it is probably USD only).

---

## 2. Download sections: platform detection, platform lists, file sizes, QR codes, web app, installer trust

### Takeaway
The leading pattern is:
- one primary button that names the detected OS (for example "Get Obsidian for Windows"), with a "More platforms" link;
- a grid of platform cards, each with architecture variants;
- a prominent web-app option ("Nothing to install").

None of the fetched download pages lists file sizes, checksums or signing notes. Obsidian offers a direct APK next to Google Play, and Craft has a QR code for mobile.

### Cited findings
- **Obsidian homepage**: the hero CTA is "Get Obsidian for Windows" next to "More platforms", which suggests OS detection; my fetch was treated as Windows. — [obsidian.md](https://obsidian.md/)
- **Obsidian /download**:
  - One primary button, "Download for Windows" (Obsidian-1.15.1.exe), with the version in the filename and a "Last updated" link to the changelog.
  - **Android**: "Google Play" plus a direct "APK" download.
  - **Windows**: "Universal" .exe. **Mac**: "Universal" .dmg.
  - **Linux**: AppImage, Snap, Deb, ARM AppImage, and a Flatpak labelled "Community maintained".
  - No file sizes, no QR code, no checksum or signing notes. — [obsidian.md/download](https://obsidian.md/download)
- **Capacities /download**:
  - Lead: "Your studio for your mind on every device: Mac, Windows, Linux, iPhone, iPad, Android and the web."
  - Primary CTA: "Open the web app", with trust chips "Free to start | Works offline | Syncs across devices".
  - **Windows card**: "Desktop app with a standard installer."
  - **Linux card**: AppImage for x64 and Arm, plus "More formats (experimental)".
  - **Web card**: "Nothing to install. Open Capacities in any modern browser."
  - Closing CTAs: "Get Started Free" and "View Pricing". — [capacities.io/download](https://capacities.io/download)
- **Craft /download**:
  - Title: "Download Craft for Free".
  - Primary row: "Download for macOS — Optimized for Apple Silicon", Windows, iOS, "Open in browser", Android.
  - Sections: Desktop / Mobile / Web Clipper. iOS and iPadOS show a **"Scan QR"** option. Windows links to the Microsoft Store and offers a direct download (x64 and ARM64).
  - Award badges sit below (Mac App of the Year, Apple Design Awards finalist, Webby). — [craft.do/download](https://www.craft.do/download)
- **Notion /desktop**:
  - Lists macOS Universal, Apple Silicon and Intel, plus Windows Universal, MSIX x64/ARM64 and .exe x64/ARM64.
  - Links to "See system requirements"; mobile is a separate "Get the app". — [notion.com/desktop](https://www.notion.com/desktop)
- **Heptabase /download**: a plain list of cards, each with a one-line description ("Download for MacOS with Apple Silicon (M1/M2/M3/M4)"). — [heptabase.com/download](https://heptabase.com/download)
- **Reflect**: a "Choose your device." block pairs each platform with its price ("Mac — Free"; "iPhone & iPad — Paid subscription"). — [reflect.app](https://reflect.app)
- **Windows SmartScreen behaviour**:
  - Microsoft's documentation says unsigned files trigger a "Windows protected your PC" warning and the user must choose "Run anyway".
  - On Windows 11, Smart App Control can block unsigned files that have no reputation, and then the "Run anyway" path may not appear. — [Microsoft Learn: SmartScreen reputation](https://learn.microsoft.com/windows/apps/package-and-deploy/smartscreen-reputation)
- **How vendors explain the warning**:
  - Blender tells users that if the file came from blender.org they can click "More Info" then "Run Anyway". — [Blender issue #120326](https://projects.blender.org/blender/blender/issues/120326)
  - CryptoSys tells users to check the publisher name before clicking "Run anyway". — [cryptosys.net](https://cryptosys.net/unrecognized-app.html)
  - Some projects publish SHA-256 values with the commands to check them (`certutil -hashfile <file> SHA256` on Windows, `shasum -a 256` on macOS/Linux). — [example UNSIGNED.md](https://raw.githubusercontent.com/stoatworks-labs/RFutils/HEAD/docs/UNSIGNED.md)
  - Caveat: a checksum hosted on the same page as the download proves little, and the click-through should be framed as safe only for the vendor's own file from the official site. — [Gridinsoft blog](https://blog.gridinsoft.com/windows-protected-your-pc-run-anyway/) (third-party blog)

### Inferences
- **No vendor addresses this for Noden.** The big apps are signed or store-distributed, so they need no trust copy. Noden's unsigned .exe and side-loaded .apk need their own pattern, borrowed from open-source and security vendors:
  - an inline note: "Windows may show 'Windows protected your PC'. This is normal for apps without a paid certificate. Click 'More info', then 'Run anyway'.";
  - optionally a screenshot of the warning;
  - the version number and date (Obsidian puts the version in the filename and links the changelog);
  - the file size;
  - the SHA-256, ideally also posted on the GitHub releases page;
  - a "prefer not to install? Use the web app" fallback.
- **Android**: Obsidian shows a raw APK link next to Google Play without any warning. For Noden (APK only), a short 3-step "allow installing from this source" note plus a QR code (Craft pattern) linking to the APK would help visitors on desktop.
- **iPhone**: no competitor documents an "Add to Home Screen" flow, because they all have App Store apps. Noden needs its own 2 to 3 step visual (Share → Add to Home Screen).
- **Web app**: putting it as a peer option, or first as Capacities does, lowers friction and doubles as the trust fallback.

### Gaps
- Whether Obsidian or Craft change the primary button by user agent; my fetches could not compare.
- Anytype and Logseq download pages (JS-rendered, not fetched).
- No fetched site showed file sizes, so I have no first-party example of that pattern.
- Signal's APK page (the reference pattern for side-loaded APK trust) was blocked by the network.

---

## 3. Privacy and data-ownership messaging (local-first, E2E, export, open formats, offline)

### Takeaway
Local-first apps use short second-person claims ("Your thoughts are yours.", "Nobody can see what's in your vault, except for you", "not even us") and back them with concrete mechanisms:
- local storage;
- no account and no telemetry;
- E2E encryption with a named algorithm;
- open formats or export;
- offline use.

Obsidian adds proof: a dedicated /security page listing independent audits.

### Cited findings
- **Obsidian homepage**:
  - Trio of claims: "Your thoughts are yours." / "Your mind is unique." / "Your knowledge should last."
  - "Obsidian stores notes privately on your device, so you can access them quickly, even offline." and "No one else can read them, not even us."
  - "Obsidian uses open file formats, so you're never locked in." and "You own your data for the long term." — [obsidian.md](https://obsidian.md/)
- **Obsidian /security**:
  - "Private by default — Your data is saved locally on your device. No account is required, no telemetry data is collected."
  - E2E encryption is AES-256.
  - "Transparency — open formats, trusted encryption algorithms, and independently audited code."
  - The audit timeline lists Cure53 (Dec 2023, Dec 2024, Oct 2024 for Sync) and Trail of Bits (Dec 2025, Sync), with summaries and full reports. — [obsidian.md/security](https://obsidian.md/security)
- **Obsidian /pricing**: "a private and secure space for your thoughts". It also says notes are local and inaccessible to Obsidian, there is no telemetry, and user data is never sold. — [obsidian.md/pricing](https://obsidian.md/pricing)
- **Anytype homepage**:
  - Pillar cards: "Private & Secure — Absolute data privacy and security. Everything in Anytype is owned and controlled by you, forever." and "Offline & Online — Inspiration doesn't need Wi-Fi."
  - Numbered privacy section:
    1. "Nobody can see what's in your vault, except for you", with "Local, on-device encryption" and "Only you have encryption keys".
    2. "Nobody can stop you from accessing your data", with "Offline account creation" and "No server, no gatekeeper: peer-to-peer sync on local networks".
    3. "Nobody is mediating the connection between your devices", with "Locally store your data, self-host your backups" and "Open protocols".
  - "Offline-first — Your vault lives on your device. No server means no lag."
  - Footer: "Made by Any — a Swiss association". — [anytype.io](https://anytype.io/)
- **Logseq**: positioned as "A privacy-first, open-source knowledge base" (title and meta description). — [logseq.com](https://logseq.com)
- **Reflect**:
  - Homepage: "Local files — Your notes live in a folder you choose."
  - Privacy controls: "Notes marked private are excluded from AI note access." with a "How privacy works" link. — [reflect.app](https://reflect.app)
  - Privacy policy TL;DR: "We don't do anything nefarious with your data… the contents of your notes are end-to-end encrypted so no plaintext ever reaches our servers". This policy is dated March 20, 2025 and predates the pivot. — [reflect.app/privacy](https://reflect.app/privacy)
- **Capacities**: "Export everything, always", Markdown and CSV export, and "Offline support" on all plans. The pricing page makes no encryption claim. — [capacities.io/pricing](https://capacities.io/pricing)
- **Craft**: "Offline access & editing" and export to PDF, Markdown and .docx on every plan, including Free. The pricing page has no privacy copy. — [craft.do/pricing](https://www.craft.do/pricing)
- **Tana**: trust-badge strip "SOC 2 Type 2 | GDPR compliant | EU hosting available | No training on your data"; the pricing FAQ says "Your data is yours." — [tana.inc](https://tana.inc); [tana.inc/pricing](https://tana.inc/pricing)
- **Mem**: the shutdown shows the risk of cloud-only apps. Users must export before January 15, 2027. — [get.mem.ai](https://get.mem.ai)

### Inferences
- **Standard claims Noden can make truthfully**:
  - "your notes stay on your device";
  - "works offline";
  - "no account needed";
  - "export anytime";
  - "PIN lock";
  - "AI only with your own key, so your notes never pass through us". Reflect uses the same BYO-key framing ("Requests go directly to your provider").
- **Encryption claims**: Noden should claim E2E or an algorithm only if its sync really is E2E. Competitors name the algorithm (AES-256) when they make the claim.
- **Visual pattern**: three short "Nobody / Your…" pillars (Anytype, Obsidian), each with one line of mechanism. Trust badges (Tana) apply only to certified companies, so they do not fit Noden.
- **Mem's shutdown**: it is a timely, factual argument for local-first and export ("if we disappear, your notes don't"). Reference it carefully, if at all.

### Gaps
- The exact visuals (icons, illustrations) could not be seen in text extraction.
- Anytype's /security page and Logseq's privacy copy were not fetched.

---

## Synthesis: the 5 to 8 patterns that fit Noden best (from the findings above)

1. **Obsidian-style framing**:
   - Homepage: "Grátis, sem limites, em um dispositivo — sem cadastro" ("Free, no limits, on one device, no sign-up").
   - Sync as a named add-on with its own section or page.
   - A static "a partir de R$X/mês" ("from R$X/month") price (not dependent on the DB) plus a refund or trial line.
   - Sources: [obsidian.md](https://obsidian.md/), [obsidian.md/sync](https://obsidian.md/sync)
2. **Pay for infrastructure, not features**: "O app é completo e grátis. Você paga só para sincronizar entre aparelhos." ("The app is complete and free. You only pay to sync between devices.") Sources: [Anytype](https://anytype.io/pricing), [Reflect](https://reflect.app)
3. **Reassurance list under the pricing**:
   - "Sem cartão para testar" (no card needed to try);
   - "Cancele quando quiser, suas notas continuam no seu aparelho" (cancel anytime, your notes stay on your device);
   - Sources: [Capacities](https://capacities.io/pricing), [Craft](https://www.craft.do/pricing)
4. **Device-chooser cards with the price on each card**:
   - "Windows — grátis" (free), "Android — grátis", "iPhone — via Safari", "Web — sem instalar" (no install).
   - Primary button by detected OS, plus "Outras plataformas" (other platforms).
   - Sources: [Reflect](https://reflect.app), [Obsidian](https://obsidian.md/), [Capacities](https://capacities.io/download)
5. **Web app as a peer option and trust fallback**: "Nada para instalar" (nothing to install). Source: [Capacities](https://capacities.io/download)
6. **Honest installer-trust block**:
   - SmartScreen explanation with the "Mais informações → Executar assim mesmo" steps (More info → Run anyway);
   - version, date and changelog link;
   - file size;
   - SHA-256 that is also posted off-page;
   - an APK QR code (Craft pattern) with 3 steps for side-loading;
   - an iPhone "Adicionar à Tela de Início" (Add to Home Screen) visual guide.
   - Sources: [Microsoft Learn](https://learn.microsoft.com/windows/apps/package-and-deploy/smartscreen-reputation), [Craft](https://www.craft.do/download), [Obsidian](https://obsidian.md/download)
7. **Three privacy pillars in second person**: "Suas notas ficam no seu aparelho" (your notes stay on your device), "Funciona offline" (works offline), "Sem conta, sem rastreamento" (no account, no tracking; only if true). Each needs a one-line mechanism (PIN lock, export, AI with your own key). Sources: [Obsidian](https://obsidian.md/), [Anytype](https://anytype.io/), [Obsidian security](https://obsidian.md/security)
8. **Export and ownership promise**:
   - "Exporte tudo quando quiser" (export everything whenever you want; Capacities' "Export everything, always");
   - name the export formats;
   - a "you own your data" line.
   - Sources: [Capacities](https://capacities.io/pricing), [Obsidian](https://obsidian.md/)
