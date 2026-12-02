# DIY: AI (Claude) sending iMessages from the user's own account with only an iPhone + Windows laptop (no Mac), as of Dec 2026

Research context: today is 2026-12-02. iOS 27 / macOS 27 are the shipping versions (Apple's own site nav lists "iOS 27", "iPhone 18 Pro", etc. — [Apple Shortcuts User Guide](https://support.apple.com/guide/shortcuts/apd602971e63/ios)). User is in South Korea, non-developer, building with Claude Code / Cowork / Claude apps.

Source-access note: pushcut.io, support.microsoft.com and tomsguide.com could not be fetched from this research environment (DNS blocked); claims from those hosts below come from search-engine snippets/summaries, not full-page reads, and are flagged as such.

---

## Q1. iOS Shortcuts: can "Send Message" run fully unattended, and can a shortcut be triggered remotely? (Draft -> approve -> Shortcut sends)

### Takeaway
Yes, since iOS 17 a Shortcuts automation containing Apple's "Send Message" can send an iMessage with zero taps, provided the trigger is set to run without confirmation, the action's "Show Compose Sheet / Show When Run" is off, a single specific phone number/email is chosen, and the first-run privacy prompt was answered "Always Allow". iOS 27 adds group-chat sending, Messages actions, persistent storage, and a "When I receive a notification from [app]" trigger. However, there is still no native webhook/remote trigger on iPhone; remote triggering needs a third-party app (e.g., Pushcut), which for fully unattended execution requires the app in the foreground on an always-on device — impractical for a user's only phone. The most realistic no-Mac pattern is therefore: Claude drafts -> user approves (a tap on a notification/shortcut, or marking "approved" in a shared queue) -> an on-phone Shortcut sends.

### Cited Findings
**Unattended send — settings layers**
- Four separate checkpoints can stop a message automation: (1) the trigger setting — "Run Immediately vs Run After Confirmation on iOS 17 to iOS 26, or Confirm Before Run on iOS 27"; (2) the Send Message action's own "Show When Run" (older) / "Show Compose Sheet" (newer) option — if on, it opens a filled-in message and waits for you to press send; (3) a first-run privacy dialog (Allow Once / Always Allow / Don't Allow); (4) third-party app actions (e.g., WhatsApp) decide themselves whether they send in background — [Finny blog (third-party, 2026)](https://getfinny.app/blog/shortcut-automation-confirm-send-message-2026)
- Version history: iOS 16 and earlier — Message, Email, Arrive, Leave, Wi‑Fi and Bluetooth triggers always asked; iOS 17 — "Run Immediately added for almost every trigger, Message included"; iOS 18 — Messages gained Send Later; iOS 26 — Run Immediately / Run After Confirmation / Don't Run in the Automation tab; iOS 27 — triggers moved to the top of the shortcut with "Confirm Before Run", and "Allow Running When Locked" under Privacy lets it run without confirming — [Finny blog](https://getfinny.app/blog/shortcut-automation-confirm-send-message-2026)
- Recommended silent-send recipe (iOS 27): Send Message with recipient set to one specific number/email; turn off Show Compose Sheet; add trigger (e.g., Time of Day) with Confirm Before Run off; Info -> Privacy -> Allow Running When Locked; run once by hand and answer "Always Allow"; after a restart, unlock the phone once before relying on it — [Finny blog](https://getfinny.app/blog/shortcut-automation-confirm-send-message-2026)
- Older Apple documentation and Apple Community threads state Message/Email/Arrive/Leave/Wi‑Fi/Bluetooth triggers "cannot be run automatically" and users reported prompts even with "Run Immediately" — these reflect pre‑iOS 17 behaviour; sources conflict by version — [Apple Community thread](https://discussions.apple.com/thread/252615421?page=1); [Apple Community: automations won't send if locked](https://discussions.apple.com/thread/255141835); [Apple Support (older version guide)](https://support.apple.com/en-kg/guide/shortcuts/apd602971e63/5.0/ios)
- Messages "Send Later" (iOS 18+): schedule a single iMessage up to 14 days ahead, iMessage conversations only (not SMS/RCS), no repeat — [Finny blog citing MacRumors](https://getfinny.app/blog/shortcut-automation-confirm-send-message-2026)

**iOS 26 / iOS 27 Shortcuts changes relevant to messaging**
- iOS 26 added Messages "Find Message" and "Find Conversation" actions and the "Use Model" action (Apple Intelligence models or ChatGPT) — [Apple: What's new in Shortcuts 26](https://support.apple.com/125148)
- iOS 27: new Messages actions "Send Tapback", "Mark as Read", "Delete Messages", "Delete Conversations", "Open Inbox", "Search in Messages"; "Send Message now supports sending to group chats"; "Find Message can now filter by sender"; new automations: Notifications ("When I receive a notification from News"), Keyboard, Screenshot — [9to5Mac, Sep 29 2026](https://9to5mac.com/2026/09/29/ios-27s-shortcuts-app-adds-35-new-improved-actions-heres-whats-new/)
- iOS 27 adds Store Content / Get Stored Content / Delete Stored Content (persistent values; "Global Value" saved in iCloud so any shortcut on any of your devices can read/write it — useful for storing an API key or a queue); "Get What's On Screen" can read Messages on screen; "Get Selected Text"; "Otherwise If" — [MacStories iOS 27 review](https://www.macstories.net/stories/ios-and-ipados-27-review/12/)
- iOS 27 lets you create shortcuts from a natural-language description ("Describe a Shortcut", iPhone 15 Pro and newer); automations are now "special actions" at the top of the editor and sync between devices — [MacRumors iOS 27 Shortcuts guide](https://www.macrumors.com/guide/ios-27-shortcuts/); [Apple: New in iOS 27](https://support.apple.com/en-us/149045)
- Apple Intelligence (incl. "Use Model") supports Korean among its languages (per Apple's iOS 26 notes); some server-side features have daily usage limits in iOS 27 — [Apple 125148](https://support.apple.com/125148); [Apple 149045 via search summary](https://support.apple.com/en-us/149045)

**Remote triggering**
- Pushcut Automation Server: run a shortcut via HTTP `POST/GET https://api.pushcut.io/[secret]/execute?shortcut=[name]`, optional JSON body with `input`; BUT "the Pushcut automation server can only process requests while in the foreground (ie: the Pushcut app must be visible on the screen)", intended for a dedicated always-on iOS device, and "any shortcut that is executed must complete without user interaction" — [Pushcut help: Automation Server (via search snippet; page not directly fetchable)](https://pushcut.io/help/automation_server)
- IFTTT Webhooks can trigger Pushcut notifications or run a Pushcut shortcut on the iOS device — [IFTTT Webhooks + Pushcut](https://ifttt.com/connect/maker_webhooks/pushcut); [IFTTT applet](https://ifttt.com/applets/aTwdXqDi-run-pushcut-shortcut-when-a-webhook-event-is-received)
- An example community pattern: a Shortcuts Message automation forwards a received text to Claude via an API request and sends the answer back (Tom's Guide "text Claude like a personal assistant") — [Tom's Guide (search summary only)](https://www.tomsguide.com/ai/i-can-text-claude-like-a-personal-assistant-now-this-iphone-shortcut-made-it-possible)

### Inferences
- **Pattern A — "Pull queue" (most automatable, no Mac, no foreground app):** Claude (Cowork/Claude Code on Windows, or Claude app) writes drafts to a shared queue the iPhone can read over HTTPS (e.g., a Google Sheet/Notion/Airtable via existing connectors, or a tiny web endpoint). User approves by flipping a status to "approved". On iPhone, one or more Time-of-Day automations (Confirm Before Run off, Allow Running When Locked) run a shortcut: Get Contents of URL -> filter approved rows -> Repeat -> Send Message (compose sheet off) -> mark row "sent". Latency = interval between scheduled times (each Time-of-Day automation fires at one clock time, so near-real-time needs many automations). Recipient handling is the weak point: Send Message with a dynamic recipient (phone number text) should work, but behaviour for dynamic recipients when locked was not verified.
- **Pattern B — "Push + tap to approve" (best human-in-the-loop):** Claude on Windows calls a Pushcut (or ntfy-style) webhook with the draft text + recipient; the iPhone shows a rich notification; the user taps an action button ("Send") that runs a shortcut receiving the input and executing Send Message. One tap = approval; nothing sends without it. This avoids the foreground requirement because it uses notifications, not the Automation Server. (Pushcut notification-action mechanics not verified from primary docs in this session.)
- **Pattern C — iOS 27 Notification trigger:** "When I receive a notification from [app]" could in theory fire a send shortcut when a notification arrives from a relay app, giving true push-triggered zero-tap sending. Whether the notification's text is passed to the shortcut as input, and whether it can run without confirmation, was not verified.
- **Pattern D — "Message to self" keyword trigger:** A Message trigger ("When I get a message containing X") can fire Run Immediately since iOS 17, but the AI would need its own channel to send a message to the user's phone (email/SMS gateway), adding complexity; Email trigger is an option too. Risky for spoofing — anyone who knows the keyword could cause sends; needs a secret token check.
- For a non-developer, Claude can author the shortcut steps (or the user can use iOS 27 "Describe a Shortcut"); Claude cannot directly create .shortcut files on the phone, so the user does the tapping in the Shortcuts editor following Claude's instructions.

### Gaps
- Could not fetch Apple's current iOS 27 automation page text verbatim (page rendered as TOC only); iOS 27 "Confirm Before Run" / "Allow Running When Locked" claims rest on a third-party blog (Finny).
- Pushcut pricing (Pro tier needed for Automation Server / webhooks?) and notification-action details unverified — pushcut.io blocked.
- Scriptable, a-Shell, Toolbox Pro, HomeKit/Home-app automation as remote triggers: not researched in this session (tool budget). HomeKit automations can run shortcuts only on a home hub (Apple TV/HomePod) and Home-hub shortcuts historically can't use Messages — unverified.
- Whether the iOS 27 Notifications trigger passes notification content as shortcut input is unconfirmed.
- No verified data on reliability of locked-phone sends after iOS updates/restarts beyond the Finny note ("unlock once after restart").

---

## Q2. Claude iOS app / Siri / App Intents (and ChatGPT iOS): native messaging hand-off or phone control?

### Takeaway
Claude's iOS app can draft a text and hand off to Messages with the text pre-filled, but the user must open the card and press Send — there is no autonomous sending. It also exposes an "Ask Claude" App Intent usable inside Shortcuts, which can be chained into a Shortcuts "Send Message" step (that's how you get Claude-written + Shortcuts-sent). ChatGPT's native Apple Messages integration (Aug 2026) is Mac-only (Apple silicon desktop app), not iOS.

### Cited Findings
- Claude iOS "Use Claude with iOS apps": supported system apps are Messages, Mail, Calendar, Maps, Reminders, Location Services; third-party WhatsApp, Slack, Messenger, Signal, Gmail, Outlook mentioned; Claude drafts and shows a preview, you "Tap the message card to open your Messages app or Mail app", review, then "Send the message as you normally would"; no automatic sending described; available on all Claude plans — [Claude Help Center 11869619](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps)
- Messages/Email need no separate permission because they use the device's built-in sharing system — [Claude Help Center 11869619 (search summary)](https://support.claude.com/en/articles/11869619-using-claude-with-ios-apps)
- Claude for iOS supports the "Ask Claude" App Intent (usable from Siri/Spotlight etc. without opening the app), can be used as a building block in Shortcuts and chained; uses the default model shown in the app; usage counts toward plan limits (article dated July 9, 2026; requires iOS 18+ per earlier version) — [Claude Help Center 10263469](https://support.claude.com/en/articles/10263469-use-claude-app-intents-shortcuts-and-widgets-on-ios)
- Third-party texting-Claude setups (Tom's Guide) rely on an API call in Shortcuts rather than the built-in intent, and part of the flow needs the Claude app open — [Claude help/Tom's Guide via search summary](https://www.tomsguide.com/ai/i-can-text-claude-like-a-personal-assistant-now-this-iphone-shortcut-made-it-possible)
- ChatGPT Apple Messages plugin launched Aug 20, 2026: works only in the ChatGPT desktop app on Apple-silicon Macs; reads/searches Messages and sends on user's behalf; by default asks the user to approve messages and recipients before sending; no indication of iOS expansion — [TechCrunch](https://techcrunch.com/2026/08/20/chatgpt-can-now-send-texts-for-you-with-new-apple-messages-plugin/); [9to5Mac](https://9to5mac.com/2026/08/20/chatgpt-update-adds-apple-messages-integration-on-mac/); [MacRumors](https://macrumors.com/2026/08/20/chatgpt-imessages-mac)
- iOS 26 Shortcuts "Use Model" can call Apple Intelligence models or ChatGPT inside a shortcut — [Apple 125148](https://support.apple.com/125148)

### Inferences
- **Zero-build option (works today):** Ask Claude (iOS app) "draft a reply to X saying…" -> tap card -> Messages opens pre-filled -> tap Send. 2 taps, fully human-in-the-loop, no setup, any Claude plan. Best baseline for a non-developer.
- **Low-build option:** One Shortcut: Ask for Input (instruction) -> Ask Claude (intent) -> Ask for Input with default = Claude's draft (lets user edit) or Choose from Menu "Send / Cancel" -> Send Message (compose sheet off, or on for a final review). Triggered by Siri, Action button, widget, or Back Tap. This is "draft -> approve -> send" entirely on iPhone.
- Claude's context for drafting is limited: the Claude iOS app cannot read the user's iMessage history; iOS 27 "Find Message"/"Get What's On Screen" actions could pass the incoming message text into the Ask Claude prompt inside a shortcut.
- Neither Claude nor ChatGPT offers an iPhone-native autonomous iMessage sender as of Dec 2026 per these sources; the Mac-only ChatGPT plugin confirms the full-access path still requires a Mac.

### Gaps
- Whether "Ask Claude" intent runs fully in the background inside an automation (no app open) when triggered from a locked phone is not documented.
- Could not read Tom's Guide "ChatGPT pulled ahead of Claude" article (blocked); whether Claude announced any Messages connector for iOS after Aug 2026 not found.
- Siri AI (iOS 27) + Claude integration specifics not researched.

---

## Q3. Windows Phone Link with iPhone: can it be automated (UI automation, Power Automate Desktop, AutoHotkey, Claude computer use/Cowork, Desktop Commander MCP)?

### Takeaway
Technically yes, but fragile. Phone Link has no public API; automation means driving its UI (Windows UI Automation via PowerShell, AutoHotkey, Power Automate Desktop, or Claude computer use in Cowork on Windows). An open-source MCP server (phonelink-mcp-server) already does this. Hard limits from Phone Link-for-iPhone itself apply: Bluetooth connection required, no group iMessage, no photos/video, no history, messages visible only while connected, and Phone Link's UI changes can break scripts. It also needs the laptop on/awake with Phone Link window visible.

### Cited Findings
**Phone Link for iPhone capabilities/limits**
- Phone Link for iOS: send/receive texts via iMessage, calls, notifications; requires iOS 14+, Windows 11, and Bluetooth connection — [MacRumors 2023](https://www.macrumors.com/2023/05/15/microsoft-completes-imessage-phone-link-rollout/); [TechCrunch 2023](https://techcrunch.com/2023/05/15/phone-link-for-ios-is-now-available-to-all-windows-11-users)
- No full iMessage history; group messages not supported (seen as notifications only, reply on iPhone); no image/video sending — [Microsoft Support "Sending a message" / 4539634 (search summary; page blocked)](https://support.microsoft.com/help/4539634); [MacRumors](https://www.macrumors.com/2023/04/26/microsoft-rolling-out-phone-link-imessage/)
- Messages are delivered to the PC only while the iPhone is connected via Bluetooth; disconnecting removes the history; iMessage vs SMS appear as identical gray bubbles; group messages can be mis-threaded into 1:1 conversations — [Microsoft Support 4539634 (search summary)](https://support.microsoft.com/en-us/help/4539634/troubleshooting-for-messages-in-the-your-phone-app)
- No Power Automate connector for Phone Link was found; Power Automate mobile app is only a flow client — [search results incl. Power Automate App Store page](https://apps.apple.com/app/id1094928825)
- No 2026 source confirming Microsoft added group or media support for iPhone — (absence noted in searches above)

**Existing automation projects**
- `Heartran/phonelink-mcp-server` (MIT, 1 star, 16 commits, forks e.g. CraftOldWang): MCP server that "scrapes the UI using PowerShell + .NET's System.Windows.Automation" because "Microsoft doesn't offer public APIs for Phone Link". Tools: `phonelink_get_status`, `phonelink_get_messages`, `phonelink_get_calls`, `phonelink_get_notifications`, `phonelink_get_photos`, `phonelink_inspect_ui`, `phonelink_send_message`, `phonelink_make_call`, `phonelink_launch_app`. Requires Windows 10/11 + Phone Link paired, Node.js 18+, PowerShell 5.1+/7+. Install: `npm install && npm run build`, add `node dist/index.js` to `claude_desktop_config.json`. Limitations: breaks when Phone Link UI changes; "one element-name language per session, tied to the Windows display language"; only one tool at a time; Phone Link window must be visible (not minimized) for some operations. README does not state iPhone support explicitly (describes "SMS") — [GitHub Heartran/phonelink-mcp-server](https://github.com/Heartran/phonelink-mcp-server); [Glama listing](https://glama.ai/mcp/servers/Heartran/phonelink-mcp-server); [CraftOldWang fork](https://github.com/CraftOldWang/phonelink-mcp-server)
- `JimmyLee80601/phonelink-mcp` lists SMS send/read but is tied to a Samsung S23 Ultra + Dell setup (Android) — [GitHub](https://github.com/JimmyLee80601/phonelink-mcp)

**Claude computer use / Cowork on Windows**
- Computer use is available in Cowork and Claude Code inside Claude Desktop on macOS and Windows; Pro/Max/Ultra plans (Team/Enterprise beta, admin-enabled); Claude tries connectors first, then browser, then direct screen interaction (clicking/typing), which is "slower and more error-prone"; Claude must ask before using each app and the user approves; most apps get full access; no sandbox; Anthropic advises against sensitive data; computer must be awake and Claude Desktop open; complex tasks may need a retry — [Claude Help Center 14128542](https://support.claude.com/en/articles/14128542)
- Cowork came to Windows Feb 2026; available on all paid plans on macOS/Windows from April 2026 — [eWeek](https://www.eweek.com/news/claude-cowork-general-availability-enterprise-controls/); [Thurrott](https://www.thurrott.com/a-i/anthropic/334498/anthropic-brings-claude-computer-use-to-windows)

### Inferences
- **Option 1 (no code): Claude Cowork computer use drives Phone Link.** User says "reply to Minji in Phone Link: '…'". Claude screenshots, finds the conversation, types, and (only after the user says OK) clicks Send. Works for 1:1 text only; slow; per-app approval gives a natural checkpoint. Good for occasional use.
- **Option 2 (light setup): phonelink-mcp-server in Claude Desktop/Cowork.** Faster/more deterministic than screenshots. Caveat for a Korean user: UI element names depend on Windows display language — if Windows is in Korean, the script's English element names may not match without config changes; Claude Code can help patch. iPhone compatibility must be tested (README speaks of SMS/Android-style features like photos).
- **Option 3: AutoHotkey / Power Automate Desktop UI flow** — possible but more brittle and needs more hand-building than Option 2; no advantage for a non-developer working with Claude.
- Overall reliability: medium-low. Bluetooth drops, Phone Link reconnect prompts, UI updates, and "no history" mean the AI has little conversation context to draft from (it only sees messages received while connected). Best used for sending, not for reading history.
- Cost: Phone Link free; Cowork computer use needs a paid Claude plan (Pro or higher).

### Gaps
- Could not verify (support.microsoft.com blocked) whether Phone Link-for-iPhone can start a brand-new conversation with any contact vs only reply, and whether iPhone-side sends go as iMessage vs SMS reliably (some reports say Bluetooth MAP sends may fall back to SMS) — not confirmed.
- No hands-on reliability data/benchmarks for Claude computer use on Phone Link.
- Phone Link iPhone support availability specifically in South Korea not verified.
- phonelink-mcp-server last-commit date and iPhone testing status unknown.
- Desktop Commander MCP specific use with Phone Link not researched (it provides shells/PowerShell, so it could run the same UI Automation scripts — inference only).

---

## Q4. MCP servers / open-source projects for iPhone + Windows iMessage sending

### Takeaway
The only relevant open-source projects found are Phone Link UI-automation MCP servers (Heartran/phonelink-mcp-server and forks). Most iMessage MCP servers depend on macOS (chat.db/AppleScript) and do not apply. No project was found that sends iMessage from an iPhone + Windows setup via an official API.

### Cited Findings
- phonelink-mcp-server (Windows UI Automation of Phone Link, includes `phonelink_send_message`) — [GitHub](https://github.com/Heartran/phonelink-mcp-server)
- Other phone MCPs found are Android-only: Google-Messages-MCP (pair Android, SMS/RCS), phone-mcp (ADB), phonelink-mcp (Samsung) — [Google-Messages-MCP](https://github.com/jaredwsimmons/Google-Messages-MCP); [phone-mcp](https://github.com/hao-cyber/phone-mcp); [JimmyLee80601/phonelink-mcp](https://github.com/JimmyLee80601/phonelink-mcp)
- GitHub topic "phone-link" exists for related projects — [GitHub topics](https://github.com/topics/phone-link)

### Inferences
- For iPhone users, the practical "MCP" path is either phonelink-mcp-server (Windows) or building a small custom MCP/web endpoint that writes drafts into a queue consumed by an iPhone Shortcut (Pattern A/B in Q1). Claude Code could build that endpoint (e.g., a free-tier serverless function or just use Google Sheets/Notion connectors already available) for a non-developer.

### Gaps
- Did not exhaustively search for iOS-Shortcuts-based MCP bridges (e.g., "shortcuts MCP" that calls Pushcut) — possible but not found within tool budget.

---

## Q5. Approval / safety design: human-in-the-loop "draft, then I confirm before sending"

### Takeaway
Every viable no-Mac path can be made approval-first, and several have approval built in: the Claude iOS hand-off (user presses Send), Send Message with "Show Compose Sheet" on, Cowork's per-app permission + chat confirmation, and ChatGPT's Mac plugin default (approve messages and recipients) shows industry practice. The safest design keeps the final "send" bound to an explicit user tap or an explicit "approved" flag, with fixed recipient allowlists.

### Cited Findings
- Claude iOS: user taps the card, reviews/edits in Messages, then sends — [Claude Help 11869619](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps)
- Send Message's "Show Compose Sheet / Show When Run" option, when on, opens a filled message and waits for the user to press send — [Finny blog](https://getfinny.app/blog/shortcut-automation-confirm-send-message-2026)
- iOS 27 automations with Allow Running When Locked "stop notifying you when they fire" — [Finny blog](https://getfinny.app/blog/shortcut-automation-confirm-send-message-2026)
- Claude computer use requires approval per app, can be stopped anytime, apps can be blocked; no sandbox; avoid sensitive data — [Claude Help 14128542](https://support.claude.com/en/articles/14128542)
- ChatGPT Mac Messages plugin by default asks the user to approve messages and recipients before sending — [TechCrunch](https://techcrunch.com/2026/08/20/chatgpt-can-now-send-texts-for-you-with-new-apple-messages-plugin/) (via search summary)
- Pushcut Automation Server shortcuts must complete without user interaction (so an approval step cannot be inside a server-run shortcut) — [Pushcut help (snippet)](https://pushcut.io/help/automation_server)

### Inferences
- Recommended approval patterns ranked by simplicity:
  1. Claude iOS app hand-off (approval = pressing Send in Messages).
  2. Shortcut with "Choose from Menu: Send / Edit / Cancel" or editable "Ask for Input" before Send Message.
  3. Push notification with "Send" action button (approval = one tap on notification).
  4. Queue with status column (approval = marking "approved" in a sheet/Notion from Windows or phone); scheduled iPhone automation sends only approved rows and writes back "sent" + timestamp (audit log).
- Safety guards to include: recipient allowlist stored in the shortcut (Store Content) — reject unknown numbers; max messages per run; secret token if any webhook/keyword trigger is exposed; log every send; never let a received-message trigger auto-reply without approval (prompt-injection risk from incoming texts); keep "Allow Running When Locked" off unless needed.

### Gaps
- No official Apple guidance found on rate limits / spam flags for automated iMessage sending from a personal account.

---

## Cost summary (for report writer; partly unverified)
- iOS Shortcuts, Messages, Phone Link: free (built-in) — Phone Link requirements per [MacRumors](https://www.macrumors.com/2023/05/15/microsoft-completes-imessage-phone-link-rollout/).
- Claude iOS app hand-off and "Ask Claude" intent: available on all Claude plans (usage counts toward limits) — [Claude Help 11869619](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps); [10263469](https://support.claude.com/en/articles/10263469-use-claude-app-intents-shortcuts-and-widgets-on-ios).
- Cowork computer use: Pro/Max/Ultra (paid) — [Claude Help 14128542](https://support.claude.com/en/articles/14128542). Exact KRW/USD prices not verified in this session.
- Pushcut: paid tier likely needed for webhooks/Automation Server — price NOT verified (site blocked).
- phonelink-mcp-server: free (MIT) + Node.js — [GitHub](https://github.com/Heartran/phonelink-mcp-server).
- Claude API (if a Shortcut calls the API directly instead of the Ask Claude intent): pay-per-token; not researched here.
