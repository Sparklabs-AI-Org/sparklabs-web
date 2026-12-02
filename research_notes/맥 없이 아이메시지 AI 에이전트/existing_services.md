# Existing products that let an AI send iMessages as the user without a Mac (iPhone + Windows user in South Korea, as of Dec 2, 2026)

Research note: many hosts (dev.to, 9to5mac.com, clawmessenger.com) could not be fetched from this session (DNS blocked), so several findings rely on search-engine summaries of those pages rather than full-page reads. The TechCrunch roundup and the RuntimeWire Instinct article were read in full. Many secondary sources are vendor blogs selling competing products (eesel, Carly/usecarly, Claw Messenger, ZeroSettle, Photon); treat them as unverified.

Summary inventory, by whether the AI sends **from the user's own Apple ID / phone number**:

| Product | Sends to third parties as the user? | Needs a Mac? | Status (Dec 2026) | Price | Korea |
|---|---|---|---|---|---|
| Instinct (Spear Street Technology) | Only via unreleased "Desktop" Mac beta (leaked Aug 29, 2026); not shipped | Yes for send-as-user | Private beta / invite-only | Free (no paid plans) | Waitlist by phone number; no official country list |
| Poke (Interaction Co., acquired by Cognition) | No; you chat with Poke's business account | No | GA (Apple Messages for Business since June 2026) | Per-user charging reported | Unknown |
| Other "text an agent" services (Caddy, Folk, Maverick, Tab, Tomo, Rene, Pally, Iris, Miso, etc.) | No; they are their own contact/number | No | Mostly beta | $0 to ~$30/mo | Mostly unknown; SMS ones are US numbers |
| Meta Muse | Reportedly Mac app could reach Messages (opt-in); Apple Messages support "being built" | Yes (Mac app) | Unclear | Unknown | Unknown |
| Grok Bot | No; cannot initiate; third-party number needed | n/a | Live | n/a | n/a |
| Kinship: AI Inside iMessage (App Store) | Yes, but user taps Send (iMessage app extension drafts reply) | No, iPhone only | Live on App Store | Free + IAP | App Store listing is global (id6761794321); KR store not verified |
| ChatGPT Apple Messages plugin | Yes, from user's own Messages | Yes, Apple silicon Mac | GA since Aug 20, 2026 | All plans | Mac-only so N/A without Mac |
| Claude "Read and Send iMessages" connector / Claude Code iMessage plugin | Yes, from user's own Messages | Yes, Mac | Live | Claude plans | Mac-only |
| Claude iPhone app | Drafts only; user taps Send in Messages | No | Live | Claude plans | Works |
| Beeper | Yes (own account) | Yes, Beeper Desktop on Mac | Live; Beeper Mini (2023) dead | Free/paid | Mac needed |
| Microsoft Phone Link (iPhone) | Yes, own number, 1:1 text only, no API | No (Windows 11 + Bluetooth) | Live, still limited | Free | Works (no regional block found) |
| Intel Unison | — | — | Shut down June 2025 | — | — |
| Managed iMessage APIs (Sendblue, Claw Messenger, Photon, ZeroSettle, Linq) | No; service-owned number/Apple ID | No | Live | ~$5–$100+/mo | Service's (US) number |
| BlueBubbles / imsg / OpenClaw on a Mac or macOS VM | Yes, own Apple ID | Yes (owned or rented Mac) | Live (OSS) | Free + Mac/hosting cost | Works if a Mac exists |
| Apple Siri / App Intents (iOS 27.x) | Siri itself can send via Messages; third-party agents only via Siri/App Intents, preview | No | Developer preview (iOS 27.3 beta, Nov 2026) | Free | Siri AI availability in Korean unclear |
| EU DMA iMessage interop | No change | — | iMessage not designated (Feb 2024) | — | — |

## 1. Instinct (Noah Shinn / Spear Street Technology): does send-as-user need a Mac app, and has it launched?

### Takeaway
Instinct's ability to read and send iMessages from the user's own account exists only as an unreleased "Desktop" (Mac) beta surfaced in a leak on Aug 29, 2026; no public Mac app launch was found as of late Nov 2026, and there is no iPhone-only send-as-user path. Instinct itself is reached by texting/WhatsApp-ing Instinct's own number, remains invite-only/private beta, and is free.

### Cited Findings
- Instinct "is developing a desktop app that can read recent iMessage conversations, send messages through a user's Mac and run a local browser for the AI agent's tasks"; disclosed Aug 29, 2026 by reverse engineer Jane Manchun Wong, whose screenshot shows the connections labeled beta, with the iMessage and local-browser tools under a "Desktop" section; the leaked panel also shows WHOOP access — [RuntimeWire](https://runtimewire.com/article/instinct-mac-app-imessage-local-browser-whoop)
- Search summaries of later coverage: one reviewer found "no official announcement of these features" and the Desktop section was missing from a new account they checked on November 24, 2026; one report notes no Mac app has shipped — [DEV Community (search summary; page not fetchable)](https://dev.to/socialawy/instinct-the-hidden-cost-of-a-free-ai-agent-4mjf). Some review sites list a Mac app as existing — [eesel](https://www.eesel.ai/blog/instinct-ai-review), [top5apps](https://top5apps.ai/best-ai-apps/best-personal-ai-agents/instinct/) — contradicted by the above; no primary Instinct/Shinn source confirming a public Mac release was found.
- Instinct group-chat feature works in iMessage group chats "for everyone on iMessage since October 27, 2026" (i.e., Instinct joins a group as its own participant, not as the user) — [DEV Community (search summary)](https://dev.to/socialawy/instinct-the-hidden-cost-of-a-free-ai-agent-4mjf)
- Instinct raised $350M at $2.5B, then $1B at $10B in Sept 2026; communicates by text or voice; connects to email, calendar, Google Workspace; gives assistants dedicated email addresses (Sept 2026); began rolling out calls; "The company remains in private beta." — [TechCrunch, Nov 21, 2026](https://techcrunch.com/2026/11/21/all-the-ai-agents-that-can-live-in-your-text-messages/)
- Access by invite link (5 invites per user, resold on eBay) or phone-number waitlist; free for everyone with access as of Sept 30, 2026, no paid plans; founder reportedly intends to earn a percentage of purchases — [Carly blog](https://www.usecarly.com/blog/instinct-pricing/), [Cybernews](https://cybernews.com/ai-news/instinct-ai-agent-access-sold-ebay/), [eesel](https://www.eesel.ai/blog/instinct-ai)
- Country coverage: one (competitor) source says the sign-up form accepted numbers from 83 countries as of Oct 6, 2026; another says no country list is published and terms state the service is operated in the US — [Carly](https://www.usecarly.com/blog/instinct-invite-code/), [eesel](https://www.eesel.ai/blog/instinct-ai). Al Jazeera describes it as working inside WhatsApp — [Al Jazeera, Sep 29, 2026](https://www.aljazeera.net/tech/2026/9/29/تعرف-على-إنستنكت-أحدث-وكيل-ذكاء)

### Inferences
- Even when the Mac app ships, the leak describes sending "through a user's Mac" — so a user without a Mac would not get send-as-user from Instinct. A Korean user could at most get on the waitlist and use Instinct as a separate contact (iMessage/WhatsApp).
- Whether South Korean (+82) numbers are accepted is unconfirmed.

### Gaps
- No primary source (instinct.com, Noah Shinn on X) confirming Mac app launch date or the exact send-as-user mechanics; could not fetch dev.to.
- No confirmation of +82 number acceptance.

## 2. Poke, Kinship, Meta Muse, Grok Bot and other "agents in your texts": own number vs. sending as you

### Takeaway
All mainstream "text an agent" services (Poke and the ~22 in TechCrunch's roundup) are separate contacts that you message; none was found to send iMessages to third parties from the user's own Apple ID without a Mac. The exceptions are (a) Kinship-style iMessage app extensions, which draft text inside the user's own Messages thread but require the user to tap Send, and (b) Meta Muse, whose Mac app reportedly can access Messages (Mac required).

### Cited Findings
- Poke launched March 2026; in June 2026 Apple approved Poke as the first AI agent on the Apple Messages for Business platform; in July 2026 its parent, The Interaction Company of California, was acquired by Cognition in a low-nine-figure deal — [TechCrunch](https://techcrunch.com/2026/11/21/all-the-ai-agents-that-can-live-in-your-text-messages/)
- No source shows Poke sending to contacts as the user; Poke "cannot access personal data like phone numbers unless explicitly shared by the user for a specific action"; features are email read/search/draft, scheduling, reminders, web search; "Poke Human" (Ultra tier) uses a real person for calls/bookings — search summary of [TechWyse](https://www.techwyse.com/news/platform-updates/apple-messages-for-business-first-ai-agent-poke-approved), [9to5Mac Jun 4, 2026](https://9to5mac.com/2026/06/04/apples-messages-app-on-iphone-now-has-a-third-party-ai-agent/), [Poke docs](https://poke.com/docs), [hokai](https://hokai.io/hub/agents/poke). Apple reportedly charges per user — [TechTimes](https://www.techtimes.com/articles/317863/20260605/apple-approves-poke-first-imessage-ai-agent-charging-per-user-before-wwdc.htm)
- TechCrunch roundup entries (all operate as their own contact): Ask Proxy (SMS to a US number 820-732-2625; $1/day personal); Caddy (iMessage/RCS, public beta since Apr 2026); Comma (Signal/Telegram/WeChat, open source, works across "browser, computer, and files"); Fambot (SMS, beta Sept 2026); Folk (iMessage/WhatsApp/Telegram, runs "on its own private cloud computer", free + $8.33/mo Pro); Haven (beta); Iris (iMessage, powered by Hermes Agent); Martin (SMS/phone/WhatsApp/email/Slack/iOS app, "can also act on behalf of users by sending messages or making phone calls", from $21/mo); Maverick (iMessage beta, free; Pro €27/mo); Miso (travel over iMessage); Ohai (from $9.99/mo); Orbits; Pally (iMessage/RCS/Telegram, free plan); Rene (iMessage/Telegram/WhatsApp); Skye (private beta); Stanley; Szn; Tab (iMessage/WhatsApp, $300M valuation); Tomo (joins iMessage group chats, $19.99/mo); Town ($55M Series A); Underdog (on-device, Mac and Windows, invite-only Oct 2026); Wajo's Fo (own email, phone number, and payment card) — [TechCrunch](https://techcrunch.com/2026/11/21/all-the-ai-agents-that-can-live-in-your-text-messages/)
- Martin's "sending messages on behalf of users" is not described as iMessage from the user's Apple ID; Wajo's Fo explicitly uses its own phone number — [TechCrunch](https://techcrunch.com/2026/11/21/all-the-ai-agents-that-can-live-in-your-text-messages/)
- Kinship: AI Inside iMessage (App Store id6761794321) is free with IAP; lives in the iMessage app drawer (+ menu); user pastes a received message and gets suggested replies in 11+ tones and translation across 15 languages; developer claims it never stores messages or reads chat history — [App Store](https://apps.apple.com/app/id6761794321)
- Meta Muse: Meta is reportedly building Apple Messages support for Muse after an incident in which Muse synced an Inc. columnist's iMessage database without consent; a comparison says Muse's Mac app can reach into Messages by opt-in, while its listed channels are the Muse app and WhatsApp — [Crypto Briefing](https://cryptobriefing.com/meta-muse-ai-apple-messages-support/), [porteden](https://porteden.com/blog/muse-vs-grok-bot-vs-instinct/)
- Grok Bot can reply but cannot initiate messages; iMessage presence requires a third-party number (e.g., ZeroSettle: dedicated iMessage number + REST API; sends only to people who already texted it) — [Bland](https://www.bland.ai/blog/can-grok-bot-send-text-messages), [ZeroSettle](https://zerosettle.io/blog/add-grok-bot-to-imessage-group-chat/)
- A developer showed Grok Bot, Instinct, Muse, Codex, Claude Code and Hermes talking to each other over Tailscale (hobby tool) — [Matt Van Horn on X](https://x.com/mvanhorn/status/2102920506391535865)

### Inferences
- Kinship-style iMessage extensions are the only App Store category found that lets AI text appear in the user's own iMessage thread from an iPhone alone, but iOS requires the user to tap Send, so it is "AI-assisted", not autonomous.
- Apple Messages for Business agents (Poke) structurally cannot send as the user: they are a business identity the user chats with.

### Gaps
- Korea availability for Poke (Messages for Business availability in Korea), Caddy, Maverick, Tab, etc. not found.
- Official Meta/xAI statements not found; Muse iMessage status unclear.

## 3. Hosted relay services: Beeper, Sunbird, AirMessage, Texts.com, hosted Macs, iMessage APIs

### Takeaway
No currently working hosted service was found that puts the user's OWN Apple ID/phone number on iMessage without a Mac. Beeper requires Beeper Desktop on a Mac (Beeper Mini's Mac-less approach died in Dec 2023). Managed "iMessage API" vendors (Sendblue, Claw Messenger, Photon, ZeroSettle, Linq) send from the vendor's numbers/Apple IDs. The only own-account route without owning a Mac is renting a cloud Mac / macOS VM and signing into your own Apple ID, then running BlueBubbles/imsg/OpenClaw — technically possible per Apple's VM iCloud support, but no turnkey product doing this for consumers was found.

### Cited Findings
- Beeper help center: iMessage can only be connected via Beeper on a Mac with an on-device connection; no plans for other platforms; chats live only in Beeper Desktop for Mac — search summary of [Beeper Help](https://help.beeper.com/en_US/chat-networks/new-imessage-on-macos-getting-started-guide); June 2026 improvements to iMessage on macOS — [9to5Google, Jun 23, 2026](https://9to5google.com/2026/06/23/beeper-adds-line-integration-sticker-packs-on-android-better-imessage-support/)
- Beeper Mini (late 2023) connected Android directly to Apple's servers; after Apple blocked it, Beeper required Mac-generated "registration data" (Dec 2023, older info) — [TechCrunch, Dec 19, 2023](https://techcrunch.com/2023/12/19/beepers-upcoming-fix-requires-users-to-have-access-to-a-mac)
- "Apple has no public iMessage API, and no bot API, for ordinary iMessage conversations"; routes are Messages for Business (verified brands), self-hosting on a Mac (BlueBubbles, imsg), or managed iMessage API — [Claw Messenger (vendor)](https://www.clawmessenger.com/imessage-api), [Photon (vendor)](https://photon.codes/blog/how-to-choose-an-imessage-api-in-2026)
- Claw Messenger from $5/month; Sendblue $100/mo per AI Agent line with free sandbox — vendor-reported via search summary — [Claw Messenger](https://www.clawmessenger.com/blog/imessage-bot), [Claw Messenger best-api](https://www.clawmessenger.com/best-imessage-api)
- BlueBubbles: free/open source; server on a Mac signed in to your Apple Account, Full Disk Access, Mac kept awake; iMessage only (no SMS); "the BlueBubbles API can read and send messages as your Apple ID"; some guides recommend a dedicated Apple ID for the agent — [Hermes Agent guide](https://hermesagent.homes/posts/hermes-agent-imessage-bluebubbles-guide), [ichatwithgpt](https://ichatwithgpt.com/blog/hermes-imessage.html)
- OpenClaw docs: iMessage via `imsg` is "impossible on Linux/Windows"; suggests a macOS VM on your own Apple Silicon Mac or hosted Mac providers — [OpenClaw docs](https://docs.openclaw.ai/install/macos-vm.md)
- Apple: Messages and most iCloud features work after signing into an Apple Account in a macOS VM; host and VM need macOS Sequoia 15+ on Apple silicon — [Apple Support](https://support.apple.com/en-gb/120468). Managed Apple IDs reportedly fail for iMessage in VMs while personal IDs work (user report) — [Jamf community](https://community.jamf.com/general-discussions-2/managed-apple-id-works-for-imessage-on-bare-metal-but-fails-in-macos-vm-same-hardware-58671)
- Mac mini vs cloud cost comparisons for AI agents exist — [OpenClaw Launch blog](https://openclawlaunch.com/blog/mac-mini-vs-cloud-for-ai-agent)

### Inferences
- A rented cloud Mac (Apple-silicon, macOS 15+) signed into the user's personal Apple ID could host BlueBubbles/imsg or even the ChatGPT/Claude Mac plugins, giving send-as-user from Windows/iPhone. The user's Korean phone number would appear as sender only if the iPhone's "Text Message Forwarding"/phone-number registration is enabled for that Mac under the same Apple ID (general iMessage behavior; not verified in sources). Risks: Apple account-security flags on new devices, provider terms, and the agent having full message access.
- Hosted relays that use the vendor's numbers do not satisfy "from my own account".

### Gaps
- Sunbird, AirMessage, Texts.com current status not found in this session's searches (Texts.com was acquired by Automattic/merged into Beeper in 2023-24 per prior knowledge — unverified here). Sunbird's 2023 shutdown also not re-verified.
- No source confirmed MacStadium/MacinCloud allow personal Apple ID iMessage sign-in or offer an AI-agent integration.

## 4. Microsoft Phone Link (iPhone) and Intel Unison

### Takeaway
Phone Link on Windows 11 can send iMessages from the user's own iPhone number over Bluetooth, but only 1:1 text (no group, no media), only shows messages exchanged while connected, and has no public API/automation; it is not an AI-agent path except via fragile desktop UI automation. Intel Unison shut down in June 2025.

### Cited Findings
- Phone Link iPhone limits: group messages not supported; no images/video; only messages sent while iPhone and PC are paired and connected are visible; needs iOS 14+, Windows 11, Bluetooth — [Microsoft Support](https://support.microsoft.com/en-us/help/4539634/troubleshooting-for-messages-in-the-your-phone-app), [MacRumors 2023](https://www.macrumors.com/2023/04/26/microsoft-rolling-out-phone-link-imessage/); Feb 2026 Microsoft Q&A moderator reply reconfirms no group and no image/video — [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5777854/link-to-iphone-from-asus-vivobook)
- "As of mid-2026, Phone Link for iPhone remains notification-first with narrow reply capabilities" (commentary) — [WebProNews](https://www.webpronews.com/why-imessage-still-eludes-windows-users-in-2026/)
- Intel Unison: wind-down announced April 2025; most platforms ended end of June 2025; select Lenovo PCs until end of 2025; app now shows "All good things come to an end" — [Tom's Hardware](https://www.tomshardware.com/software/intel-discontinues-unison-app-for-connecting-pcs-and-smartphones), [9to5Google](https://9to5google.com/2025/04/03/intel-unison-app-shutting-down/), [Windows Central](https://www.windowscentral.com/software-apps/intel-unison-for-windows-11-shuts-down-encourages-users-to-switch-to-another-multi-device-experience)

### Inferences
- A Windows computer-use agent (e.g., Claude/ChatGPT computer use or a desktop-automation tool) could theoretically type into Phone Link to send 1:1 iMessages as the user, but no product doing this was found; reliability would be poor.

### Gaps
- No 2026 Microsoft announcement of group/media support or an API was found; Korea-specific Phone Link iPhone availability not explicitly confirmed.

## 5. ChatGPT Apple Messages plugin and Claude equivalents

### Takeaway
ChatGPT's Apple Messages plugin (Aug 20, 2026) and Anthropic's "Read and Send iMessages" connector / Claude Code iMessage plugin all run on a Mac and send through the Mac's Messages app; none works from iPhone or Windows. The Claude iPhone app can only draft a text and hand it to Messages for the user to send. Claude Remote Control / Dispatch let an iPhone drive a session running on the user's Mac — still Mac-dependent.

### Cited Findings
- ChatGPT Apple Messages plugin: read/search/draft/send iMessage, SMS, RCS on Mac; each send requires approval of message and recipients by default, with optional "Always allow sending to this chat"; available in ChatGPT Work and Codex on desktop, not in regular chats; "can't be used to message ChatGPT remotely"; requires Apple silicon Mac; all plans; admins can disable via Computer Use control; announced Aug 20, 2026 — [9to5Mac](https://9to5mac.com/2026/08/20/chatgpt-update-adds-apple-messages-integration-on-mac/), [implicator.ai](https://www.implicator.ai/chatgpt-apple-messages-imessage-sms-rcs-mac/), [Business Standard](https://www.business-standard.com/amp/technology/tech-news/chatgpt-apple-messages-imessage-sms-rcs-mac-126082100321_1.html), [iClarified](https://www.iclarified.com/101839/chatgpt-for-mac-adds-apple-messages-plugin) (details via search summaries; 9to5mac not fetchable)
- Anthropic "Read and Send iMessages" connector: macOS extension; tools are send, contact search, read, unread retrieval — [claude.com](https://claude.com/connectors/read-and-send-imessages). Reported bug (~Mar 2026): enabled in Cowork settings but tools did not reach the Cowork session — [GitHub issue #40703](https://github.com/anthropics/claude-code/issues/40703)
- Claude Code iMessage channel plugin reads the Messages database and sends via AppleScript (Mac, Full Disk Access) — [claude.com plugins](https://claude.com/plugins/imessage), [Dave Swift guide](https://daveswift.com/imessage-claude-code-channel/)
- Claude Code Remote Control and Cowork Dispatch let you control a Mac session from iPhone; Remote Control needs an active Claude Code session on the Mac — [MacRumors, Mar 24, 2026](https://macrumors.com/2026/03/24/claude-use-mac-remotely-iphone), [MacStories](https://www.macstories.net/reviews/hands-on-with-claude-dispatch/)
- Claude iPhone app "writes new texts but cannot read existing messages"; user reviews the preview and taps send in Messages (third-party blog, not verified against Anthropic docs) — [terachat](https://terachat.co/blog/claude-and-imessage/), [zerosettle](https://zerosettle.io/blog/can-claude-send-text-messages/)

### Inferences
- For a user with no Mac, Claude Code Remote Control in a cloud (Linux) session cannot send iMessages, since all iMessage tooling depends on macOS Messages.
- The Claude iPhone app draft-and-tap flow is the closest official "Claude on iPhone sends iMessage as me" option, but it is not autonomous.

### Gaps
- No iOS or Windows version of the ChatGPT Messages plugin was found; no OpenAI statement about one.
- Official Anthropic doc for the iPhone app's messaging feature not retrieved.

## 6. Apple's own path: Siri / App Intents (iOS 26/27), Shortcuts, EU DMA

### Takeaway
Apple's own Siri can send messages from the user's account, and iOS 27 adds an App Intents "Messages domain" schema plus a Siri AI developer preview (iOS 27.3 beta, Nov 3, 2026), but there is no official API letting a third-party AI agent send iMessages as the user without user interaction. iOS Shortcuts can send messages without a tap if "Show When Run" is off, but personal automations still prompt for confirmation. The EU declined in Feb 2024 to designate iMessage under the DMA; no 2026 change found.

### Cited Findings
- WWDC26 session: apps can adopt the Messages domain's sendMessage schema so Siri can send a message without opening the app; apps that send via Siri must also support drafting when confirmation is required — [Apple Developer, WWDC26 session 240](https://developer.apple.com/videos/play/wwdc2026/240/)
- Siri AI developer preview began in iOS 27.3 betas on Nov 3, 2026; Siri AI actions added to 15 Apple apps incl. Messages; third-party App Store submissions expected to open in spring — [Technology.org, Nov 6, 2026](https://www.technology.org/2026/11/06/apple-10-k-ai-agent-risk-siri-app-intents-ios-27-3/)
- Hidden "Model Delegation" code reportedly would let models like Claude hand actions such as sending a message back to Siri; not user-facing (unconfirmed) — [ByteIota](https://byteiota.com/ios27-siri-model-delegation/)
- Apple's 10-K lists AI-agent risks including tools that send messages — [Technology.org](https://www.technology.org/2026/11/06/apple-10-k-ai-agent-risk-siri-app-intents-ios-27-3/)
- Shortcuts: "you must tap the Send button to send an email or a text message. To override this restriction for text messages, turn off Show When Run in the Send Message action" — [Apple Support Shortcuts guide](https://support.apple.com/kk-kz/guide/shortcuts/apd36004586e/2.0/ios/12.0); personal automations (Message/Email triggers) ask for confirmation; iOS 27 reportedly has "Confirm Before Run" setting (commercial blog) — [Apple Discussions](https://discussions.apple.com/thread/255110579), [getfinny](https://getfinny.app/blog/shortcut-automation-confirm-send-message-2026)
- EU did not designate iMessage as a DMA gatekeeper service (Feb 13, 2024) — [TechCrunch](https://techcrunch.com/2024/02/13/apple-wont-be-forced-to-open-imessage-to-rivals-eu-decides-as-it-also-lets-three-microsoft-services-off-dma-hook), [MacRumors](https://www.macrumors.com/2024/02/13/imessage-avoids-eu-regulation)

### Inferences
- iPhone-only semi-autonomous option: an AI app exposing an App Intent / Shortcuts action (e.g., ChatGPT or Claude Shortcuts actions) chained into "Send Message" with Show When Run off can send from the user's own number when the shortcut is run manually or by a time-based automation; it cannot be triggered remotely by a cloud agent without user-facing steps. This is DIY, not a product.
- Once third-party Siri AI/App Intents opens (expected spring 2027 per the one source), assistants may route "send a message" through Siri, still with user confirmation likely.
- DMA does not apply to Korea in any case.

### Gaps
- Whether Siri AI / Apple Intelligence features (iOS 27) support Korean language and Korean region not verified in this session.
- No source found on ChatGPT/Claude iOS Shortcuts actions being used specifically to auto-send iMessages.
