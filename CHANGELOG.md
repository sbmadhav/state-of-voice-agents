# Changelog

## December 2026 update, research cutoff December 1, 2026

### Correction, December 15, 2026
- Models and routing (section 6): the update said TypeSafe's Jev 1.14 (October 14) was still the newest commercial System-1 model. It was not. Google released Gemini Decision 1 on November 11 through its Gemini Decisions API, which takes audio among other inputs at $0.10 per million input tokens and nothing for output, and Pipecat 1.16 (November 12) added a classifier backed by it. The paragraph now says so, with two new sources (86 in all), and the byline notes the correction.
- Source numbers from [64] on moved up by one or two; source anchors (`#src-<key>`) are unchanged. `bolt-context.txt` and the narration scripts for `models` and `sources` are updated. The published recordings of those two sections now differ from the text until they are re-recorded.

The second monthly update. It carries only what changed since November and links back to the November update and the October baseline for everything else.

- Focus: insurance, with reliability, banking and health care notes. Publication date December 10, 2026.
- Headline and four comparison tiles (November value next to the new one): claim filings finished by Travelers' assistant (not reviewed to 85% to 90%), best repeat reliability (87.8% to 90.2%, Retell on its own Tell-1 model), completion with four requests in one call (19% for PolyAI's agent, against 81% with two) and California's AB 1609 starting January 1.
- Items published between November 15 and December 1 are tagged "new"; older insurance material is labeled as reviewed for the first time.
- November versus December table: 17 findings that moved (seven first reviews, one correction, nine updates).
- Insurance (section 2): published insurer results (Travelers, Hippo, Allstate, Frontline, Württembergische, Swiss Life, Aviva), all reported by the insurer or its vendor; a readiness map for insurance call types; the NAIC bulletin, New York Circular Letter 7, Colorado regulation 10-1-1 and California's AI survey.
- Reliability (section 3): Cekura's November 18 release (Retell first at 90.2% on Tell-1, PolyAI second, ElevenLabs up to 81.7%), Veris's calls with several requests, Bluejay pass^5, Hume on names and numbers, Hamming on scripted attacks, model retirements and four additions to a golden test set.
- Agent callers (section 4, new): customers' AI agents calling banks and insurers, bank limits, the UK FCA's good practice on personal AI agents and five questions for a contact center.
- Regulation (section 5): Colorado's automated-decision rules adopted (duties from January 1, enforcement paused by agreement in a pending suit), AB 1609 detail, New York City's proposed rules, FCC 26-67 in force, CIPA, the EU's Article 50 guidelines and the FCA notes.
- Models and routing (section 6): GPT-Live-1.1 plain-language hand-off and standby mode, Gemini 4 Neon, four leaderboards, four System-1 preprints, Five9's close of Level AI and Sierra's raise.
- Data controls (section 7, new): ElevenLabs, Deepgram and Telnyx controls and six contract terms.
- New releases (section 8): ten releases since November 15.
- Health care billing and banking notes (section 9): vendor volume reports, the HIPAA Security Rule timeline and a correction to the signing date of California's AB 1979 (September 30, 2026, not October). Added December 8, before publication: the first billing results found (Candid Health's calls to insurers, 59% of piloted calls resolved by ElevenLabs' account; Cedar's phone payments, 71.3% of started payments completed by Sierra's account), card and BAA controls for billing calls, a study on detecting frustrated patients, and a readiness map for four kinds of billing call (`fig-hc-1`, `fig-hc-2`).
- Claim check (section 10): two November verdicts changed, one correction and 12 new claims, one of them verified.
- Reviewed by an independent critical pass before publishing.
- All 78 cited sources link to the page they cite, each opened and checked against its claim on December 2, 2026.
- Narration scripts in `audio/2026-12/`; read time about 37 minutes. Bolt answers from the December update, then the November update, then the October baseline. New comments thread name.

## November 2026 update, research cutoff November 14, 2026

The first monthly update. From this edition on, the root page carries only what changed since the previous edition and links back for everything else; the October 2026 edition is the full baseline report.

- Focus: financial services, with health care notes.
- Headline and four comparison tiles (October value next to the new one): best repeat reliability 75.6% to 87.8%, credit union calls handled by AI (not reviewed to 37% to 90%), task completion with a TV on (38.7% to 8.6%), and the FCC opt-out rules taking effect Nov 25.
- Items published after October 12 are tagged "new"; older financial services material is labeled as reviewed for the first time.
- October versus November table: eight findings that moved.
- Financial services: published bank and credit union voice-agent results (all vendor- or company-reported), a readiness map for financial call types, and customer acceptance data.
- New failure mode: the TV in the room (Veris vendor research), with VoxLock caller-voice isolation results and controls.
- Reliability: only the three new Cekura configurations and status changes; October's seven results are unchanged.
- Regulation: financial services rules mapped (Regulation E and Z, UDAAP, FDCPA and Regulation F, fair lending, accessibility, GLBA, bank incident notification, PCI DSS 3.3.1, model risk and third-party guidance, FFIEC and NYDFS, FinCEN, FCC 26-67, FCC 24-84, Colorado, Utah).
- Fraud: a correction to October (voice is a signal, not a factor, per 2024 NYDFS guidance), a revised high-risk tier and financial fraud data.
- Models and routing: Decisions API GA, Zoom and LiveKit decision models, Jev latency and edge limits, ElevenLabs (Eleven Realtime, transcript redaction, contact center integrations), Deepgram Think-Live and Flux TTS, GPT-Live SIP, Regal's Oct 15 run, open speech models, and market consolidation (Salesforce and Cresta, Five9 and Level AI). Also shipped: Claude Fable 5.2, Phonic-1, NVIDIA NemotronLabs VoiceChat, Meta Muse voice, Pipecat, ConvFill, Dessa.
- What's new in the voice AI world (added November 14, section 8): a ranked link list of ten releases since October 12, each with its date, one line on why it matters for regulated contact centers, an evidence label and a link to the maker's announcement: ElevenLabs Scribe v3 and Scribe v3 Live, Retell LLM, Cartesia Managed Agents, Soniox STT v6, Bland Tofu-1, Rime Prism, Pipecat 1.16, Mistral Voxtral 3, xAI Grok Voice 3.0 and the Hume Audio Decision API. Health care notes and the claim check become sections 9 and 10; the research cutoff moves from November 10 to November 14; the read time is now about 26 minutes.
- Reviewed by an independent critical pass before publishing; fixes include the direction of the FCC opt-out change, credit union figures, evidence labels and the regulation map.
- Health care notes: California AB 1979, clinic results, clinical speech recognition.
- Claim check: 16 new or revised claims only.
- "Unchanged since October" index linking to each October section; the interactive tools stay in the October edition.
- Bolt answers from the November update plus the October baseline. New Open Graph image and comments thread name.

### Voice-overs and read time, November 10, 2026

- "About 23 min read" in the hero, pre-rendered from the visible text (Sources list excluded, 230 words a minute).
- AI narration of every section (ElevenLabs), with a Listen control by each heading and "Listen to the whole update" in the hero, which plays the sections in order. Disclosed as "AI voice by ElevenLabs". Each player links to its transcript; no autoplay; hidden in print.
- Narration scripts and transcripts in `audio/2026-11/` (34,443 characters), generated by `tools/narration.py`; the Voice-over workflow produces the audio once the `ELEVENLABS_API_KEY` secret is set, and the controls appear when it does.
- Voice-over audio can be hosted on Cloudflare R2: each section is recorded once, uploaded to the bucket and streamed from its public address; the repository keeps only the scripts and the manifest.
- Regulation: added New York's RAISE Act for frontier AI developers (registration opened Nov 10, 2026; effective at the start of 2027) and what it means for vendor due diligence.
- The October 2026 baseline also gets voice-overs and a read time (about 46 minutes): 27 narration scripts under `audio/2026-10/`. No report content changed.

### Editorial rewrite, November 15, 2026

- Both editions were rewritten as articles after an editorial review against technical publications (IEEE Spectrum, MIT Technology Review, The Economist's style guide, InfoQ trend reports, Stanford's AI Index, Thoughtworks Technology Radar). The standard each edition is now edited against is in `docs/editorial-style.md`.
- Every section has a heading that states its finding, a short deck, a narrative opening, a caption on each exhibit and a close. Table cells, tiles and cards are complete sentences, and terms are defined where they first appear.
- No finding, figure, source or evidence label changed. A second, independent copy-desk pass compared the new text with the old, sentence by sentence, and corrected 69 places where the rewrite had said more than the original did.
- Section headings are now claims; for example "The TV in the room" became "A second voice in the room breaks most voice agents". Section ids and numbers are unchanged, so existing links still work.
- Edition navigation on every edition: a breadcrumb, an edition switcher, and a byline with the publication date (November 15, 2026 for this update).
- Read time is about 34 minutes (was 26), because fragments became sentences.
- Bolt's context was regenerated from the rewritten text and now includes the method and disclosure notes.

### Links, sharing and read-along, November 16, 2026

- Every section is linkable: a "#" by each heading copies a permanent link to that section in the archived edition.
- Every chart and table has a Share button: copy link, LinkedIn, X, or download the image. A shared link previews as a picture of the exhibit and opens the report at that exhibit (53 exhibits across both editions).
- Read-along: while a section's narration plays, the paragraph, table row or tile being read is tinted. The page never scrolls on its own. Timings come from a speech recognizer run over the recordings, which matched 98% of the script words; that also served as a check of the recordings.
- Voice-overs: from the December 2026 edition on, evidence chips are not read aloud. The two recorded editions keep them, so transcripts still match the audio.
- The byline gives one date: published November 15, 2026. The hero narration was re-recorded to match.

## October 2026 (first edition), published October 12, 2026

- Theses: reliability gap, thinker-responder agents, and investing in limited-memory model training.
- Part I sections:
  - Reliability benchmark (Cekura Bench) and published health system results.
  - Economics model and the thinker-responder router demo.
  - Use-case readiness, trust and identity, and limited-memory models.
  - Options, a 90-day pilot with an after-day-90 plan, and a seven-seat debate.
- Part II, the technical appendix:
  - Architecture and latency.
  - pass^k reliability measurement and failure modes.
  - System-1 routing models compared, including Sierra Curie, OpenAI Decisions API, TypeSafe Jev, Laya and Arch-Router.
  - How LMLM works, deployment posture, fraud controls and regulation.
  - Claim check and sources.
- Features: interactive tags, system, light and dark themes, and PDF export.
- Research cutoff: October 12, 2026.

### Revisions, October 12, 2026
- Failure modes: added background noise and chatter, and wrong-speaker turns, with mitigations (isolating the caller's voice, diarization, speaker-aware VAD).
- Fraud controls: added voiceprint verification with liveness detection for critical transactions and authorizations.
- PDF export: the page header, footer and page numbers now follow the chosen theme, so they stay readable in dark mode.
- Navigation: Download PDF and the theme switcher are pinned outside the scrolling section links. Fixed horizontal overflow on phones.
- Evidence labels: replaced a venue label ("ICLR 2026") with the standard "independent" label.

### Revisions, October 12, 2026 (later)
- Restyled to the sbmadhav.com design system colors and type, kept in a calm, executive register. Added the site favicon and the Bolt mark in the header, which links back to sbmadhav.com.
- Added an About section with links to sbmadhav.com and LinkedIn.
- Added Ask Bolt, a Q&A assistant grounded in the report with optional web research, plus the Cloudflare Worker that powers it (`worker/`).
- Canonical address is now https://www.sbmadhav.com/state-of-voice-agents/.

### Revisions, October 12, 2026 (accessibility)
- Adopted design system 2.0: every text, control, hover, pressed and focus state meets WCAG 2.1 AA in light and dark (checked automatically on every element).
- Dark mode is calmer: soft coral and lavender accents instead of neon pink and purple.
- The sbmadhav.com home logo is now the header icon and favicon. Canonical address is https://sbmadhav.com/state-of-voice-agents/.

### Revisions, October 12, 2026 (settings and comments)
- Color mode choice is shared with every sbmadhav.com page (same saved setting), applied before the page paints.
- Ask Bolt is hidden for now while a thinker-responder version is designed.
- Added a comments section using giscus (GitHub Discussions). It stays hidden until Discussions is enabled and its category id is set.

### Revisions, October 12, 2026 (production essentials)
- New section, "What separates a good agent": a golden test set and evaluation framework, hearing the right caller (noise, side conversations, diarization), real-time emotion detection with sentiment on every call, and persona as brand.
- Woven through the page: evaluation-first in the suggested path, the pilot's golden set (200+ scenarios incl. noise and upset callers), the release scorecard, the after-day-90 plan, the think tank and the thinker's decisions (speaker and emotion).
- Dropped "System-2" terminology; the responder is a conversational LLM.

### Revisions, October 12, 2026 (public comments)
- Comments are live: a public section using utterances (GitHub issues, free and open source, no ads or tracking), replacing the hidden giscus setup. It follows the page theme and loads only when scrolled near. Direct GitHub links are shown as a fallback.

### Revisions, October 12, 2026 (pilot framing)
- Section 11 is now "A pilot playbook" instead of "Recommended next step", framed for readers at any stage: a way to start, expand or reset, or an audit for teams already in production.

### Revisions, October 12, 2026 (review feedback)
Changes after outside reviews of the page:
- Credibility:
  - The 75.6% repeat-reliability figure now shows its sample size and margin of error (about 65% to 84%); the top three platforms are effectively tied.
  - New "How to read this report" note: method, how vendors were chosen, how evidence is weighted, which tools are illustrative, and a disclosure (personal capacity, no commercial relationship with any vendor named).
- Limited-memory models: reframed as "build the governed fact store now, trial limited-memory training only once it beats retrieval." Live data such as balances and appointment slots stays on tool calls.
- Privacy: deleting a fact from the store removes it from the model, but logs, transcripts and backups need their own deletion.
- Pilot: the gates now explain where each number comes from and how to adjust it by risk. The stop rule now targets "advice beyond approved content".
- Identity: a friction-by-risk table (low, medium, high) with the trade-offs of liveness checks and texted codes.
- Thinker-responder: it works beside speech-to-speech models too. Routes are committed only on the finished turn, and the agent routes again when the caller corrects themselves.
- Emotion detection and personas: labeled as earlier-stage evidence to pilot behind the golden test set.
- Economics: new sliders for the higher cost of escalated calls and for repeat calls, plus the agent's cost per resolved call and worst, expected and best cases. Default savings are lower as a result.
- Structure:
  - A five-minute read (what we know, what to watch, what to do) replaces the suggested path.
  - Routing speed, cascade cost and the thesis checks moved to Part II, so Part I is shorter.
- Regulation section labeled as an orientation summary, not legal advice.
- Removed the note about sources that could not be retrieved.

### Revisions, October 12, 2026 (precision pass)
- Latency: says plainly that a speech-to-text, LLM, text-to-speech cascade lands near 1.5 s a turn even with a router and prefetch. Turns under 800 ms need speech-to-speech or full-duplex models.
- Pilot gate:
  - The pass^3 bar is now set by risk: about 85% for informational calls, 95% for anything that writes data or moves money.
  - A single critical failure blocks launch.
  - Framed as a risk-management choice, with its margin of error.
- Router design: new "who owns state" rule. The thinker writes typed fields each turn, the responder owns the conversation and the details it collects, and corrections or topic shifts trigger a re-route.
- Headline stats: the 18x research figure replaced with the healthcare fraud statistic; 22 ms vs 2.3 s labeled as a cross-study comparison.
- Section 9: the factual-precision chart moved to Part II; Part I keeps the business case for a governed fact store.
- Source audit, corrections:
  - Cekura Bench: "over real phone lines" replaced with "on live calls" plus how platforms were configured.
  - WellSpan: removed an unsupported Spanish-outreach detail.
  - Sierra: removed an unsupported mention of a health system speaker.
  - Talkdesk survey: respondents described correctly.
  - Knowledge-based authentication: an unsupported "over half" figure replaced with the sourced payer case.
  - Colorado: the replacement law (SB 26-189) covers automated decisions, not chatbot disclosure.
  - TCPA: consent wording notes the narrow healthcare exemptions.
  - Laya: the 76.6% score is on its own benchmark, not Banking77.
  - Jev cascade: the upper-bound note worded as the source does.
  - DATAMARK: its inconsistent baseline is noted.
  - Human cost per call: labeled as a published illustration.

### Revisions, October 12, 2026 (third review)
- Scope: the subtitle is now "Healthcare first, with notes for financial services"; full financial services coverage is planned for November.
- Corrections:
  - Tampa General is shown as 6.2 to 2.4 minutes rather than a percentage.
  - Banking77 described as 3,080 questions across 77 intents.
  - Replaced the "100 observations to detect a 5% change" rule with a correct estimate (several hundred runs per version).
  - Clarified which model each T-REx score belongs to.
  - Glossed Jev's Noul output type (a 0 to 1 "is this true?" answer).
  - Removed a duplicated statistic and an internally inconsistent case study.
- Framing:
  - The thinker-responder model is described as a deliberate difference from OpenAI's and Sierra's fast-talker design, not a convergence.
  - Thesis 1 now cites the measured 18 to 38 point gap.
  - The headline routing-speed figure was replaced with the CX survey finding.
- Additions:
  - A stop control so the thinker can cut audio mid-turn.
  - Resolution counted only with no repeat contact within 48 hours.
  - Multilingual routers for callers who mix languages.
  - Checking outbound lists against the FCC Reassigned Numbers Database.
- Section 6: two foundations (golden test set, hearing the right caller) and two experiments (emotion, persona). Personas are now a choice, then kept consistent per caller.
- Method note: Sierra appears in the market analysis where evidence exists; it was not part of the seven-platform test.
- Evidence labels: consolidated to the legend's set. Verdicts such as "holds" and "qualify" now use a neutral style. Unconfirmed laws are labeled "unverified".
- Trimmed weak evidence (a single-call noise figure, browser echo rates, a one-day gateway share, developer burnout). Think tank seats labeled as synthetic perspectives. The disclosure no longer repeats in the footer. Added a "That is the executive read" stop point after the pilot.
- Author line no longer names industries.
- Sources, the claim check, print tables and footnote numbers are now in the HTML itself, not only built by JavaScript.

### Revisions, October 12, 2026 (executive summary; edition frozen)
- New ten-minute executive summary after the opening: nine plain-language points, each linked to its evidence.
- Added:
  - PCI guidance for card payments by phone (pause recording, or masked keypad entry).
  - Redacting personal data from transcripts.
  - State call-recording consent laws.
  - Phone-network audio and integrations as practical limits.
  - What counts as a failed benchmark scenario.
- The October edition is now frozen; further changes go to the November edition (see UPDATING.md).

### Edited for readability, November 15, 2026
- The text was rewritten as an article, to the standard in `docs/editorial-style.md`: claim headings, narrative openings, captioned exhibits, complete sentences in tables, cards and the interactive tools. The findings and figures are as first published on October 12, 2026; the edit is noted under the byline.
- The headline now carries the finding: "Voice agents at the front door: ready for routine calls, not for unsupervised high-risk ones". Section ids and numbers are unchanged.
- A breadcrumb, an edition switcher and a dated byline were added. Read time is about 69 minutes (was 47), including the technical appendix.
