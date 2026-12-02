# Risks, Apple policy/terms, and security of letting an AI agent or third-party service send iMessages from a user's own Apple ID (as of Dec 2026, user in South Korea)

Research note: several primary pages (apple.com/legal, imperva.com, lindy.ai, techtimes.com) could not be fetched directly from this session (DNS blocked), and GitHub API access was refused. Findings for those pages come from search-engine summaries and secondary coverage, and are marked where relevant. The report writer should treat exact quoted contract wording as "reported", not verified verbatim.

## Q1. Apple terms (Media Services / iCloud / macOS EULA) and Apple's history of blocking third-party iMessage access

### Takeaway
No Apple term explicitly says "you may not automate Messages on your own Mac", but the iCloud terms forbid accessing or disrupting the service "through any automated means" and allow account termination for violations. The macOS license only allows macOS on Apple-branded hardware: up to 2 extra VM copies per Mac and minimum 24-hour leases for hosted Macs. Apple has repeatedly cut off unofficial iMessage clients (Beeper Mini, Dec 2023) and spam-banned Macs and Apple IDs linked to relays (Jan 2024). The only sanctioned third-party AI path is Messages for Business, which uses a business identity, not the user's own Apple ID. Poke was approved there in June 2026.

### Cited Findings
**Apple terms**
- An older iCloud terms version (quoted on forums) says users agree not to interfere with or disrupt the Service, "including accessing the Service through any automated means, like scripts or web crawlers". Commenters read this as aimed at interference, not all automation. The current US iCloud terms also say "repeated violations of the limitations may result in termination of your Account". This comes from search summaries, not a verbatim fetch. — [Apple iCloud Terms (US)](https://www.apple.com/legal/internet-services/icloud/us-en/terms.html); [Apple Community thread](https://discussions.apple.com/thread/256232613)
- Apple Media Services terms prohibit using a bot, script, or automated process to manipulate play counts or reviews. That clause is about App Store and media manipulation, not Messages. — [Apple Media Services Terms](https://www.apple.com/legal/internet-services/itunes/us/terms.html)
- An Apple Community user reported seeing Apple warn a user who sent a large number of Messages that others considered spam. The same thread reports an account deleted for an unspecified terms violation. Both are anecdotal. — [Apple Community thread](https://discussions.apple.com/thread/256232613)
- macOS license, virtualization: the license permits installing and running "up to two (2) additional copies or instances of the Apple Software within virtual operating system environments on each Apple-branded computer you own or control". The thread quoting this is titled "MacOS 27 EULA". Commentators place the clause in Section 2B(iii). macOS itself blocks a third VM. — [Apple Developer Forums thread 845455](https://developer.apple.com/forums/thread/845455); [Eclectic Light: Sequoia virtualisation](https://eclecticlight.co/2024/06/17/how-sequoia-changes-virtualisation-on-apple-silicon/); [Apple Developer Forums thread 830383](https://developer.apple.com/forums/thread/830383)
- macOS Sequoia (2024) added iCloud and Apple ID sign-in support inside macOS 15 VMs on Apple silicon. Earlier macOS VMs could not sign into Apple ID services. This matters for running Messages in a VM. — [MacRumors, June 2024](https://www.macrumors.com/2024/06/20/macos-sequoia-adds-icloud-support-vms/); [Eclectic Light: Sequoia, virtualisation and Apple ID](https://eclecticlight.co/2024/07/12/sequoia-virtualisation-and-apple-id/)
- Hosted and cloud Macs: since Big Sur, the license has a leasing section for "permitted developer services". Lease periods must be at least 24 consecutive hours, and the customer must accept all software license terms. — [AppleInsider forum report on Big Sur SLA](https://forums.appleinsider.com/discussion/218743)
- AWS bills EC2 Mac per Dedicated Host with a 24-hour minimum allocation "to comply with the Apple macOS Software License Agreement". The host cannot be released early, and only one instance runs per host. — [AWS EC2 Mac docs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-mac-instances.html); [AWS EC2 Mac FAQ](https://aws.amazon.com/ec2/instance-types/mac/faqs/)
- Apple's Messages privacy page says Apple keeps limited information about iMessage use, such as device eligibility, for up to 30 days. — [Apple Messages & Privacy](https://www.apple.com/legal/privacy/data/en/messages/)

**History of blocking**
- **Beeper Mini, Dec 2023.** Beeper Mini reverse-engineered the iMessage protocol and posed as an Apple device to Apple's push service. Apple cut it off about 3 days after launch. Apple said it "took steps to protect our users by blocking techniques that exploit fake credentials" and that it could not verify that messages sent through unauthorized means stayed end-to-end encrypted. — [TechCrunch, Dec 8 2023](https://techcrunch.com/2023/12/08/apple-cuts-off-beeper-minis-access-after-launch-of-service-that-brought-imessage-to-android/); [MacRumors, Dec 10 2023](https://www.macrumors.com/2023/12/10/apple-confirms-it-shut-down-beeper-mini/)
- Beeper shipped workarounds, and Apple blocked them again. This back-and-forth ran through mid-December 2023. — [TechCrunch, Dec 14 2023](https://techcrunch.com/2023/12/14/apple-again-targets-imessage-on-android-app-beeper-but-company-claims-it-has-a-fix); [The Register, Dec 18 2023](https://www.theregister.com/2023/12/18/beeper_blocked_imessage_whacamole_continues/)
- **Beeper Mac-based relay, Jan 2024.** Beeper's later fix used the user's own Mac for registration data. Apple then banned some of those Macs from iMessage for "spam". Beeper verified about 30 reports among about 3,500 bridge users. The bans hit Mac hardware, not the Apple IDs, so iMessage kept working on the users' other devices. Some bans were lifted after a New York Times inquiry. Beeper stopped new iMessage connections around Jan 26, 2024. — [9to5Google, Jan 16 2024](https://9to5google.com/2024/01/16/beeper-mac-ban-reports/); [AppleInsider, Jan 14 2024](https://appleinsider.com/articles/24/01/14/beeper-mini-users-find-macs-banned-from-imessage-network); [9to5Google, Jan 26 2024](https://9to5google.com/2024/01/26/beeper-imessage-disabled-apple-ban/); [Android Central](https://www.androidcentral.com/apps-software/beeper-drops-imessage-integration-after-apple-bans-linked-macs)
- **Sunbird / Nothing Chats, Nov 2023.** Researchers (Texts.com and others) found that Sunbird's iMessage-for-Android relay was not end-to-end encrypted as marketed. Messages went over plain HTTP. Message content, vCards and attachment URLs were logged to Firebase and Sentry, and authenticated users could read other users' messages and files. One analysis counted more than 630,000 media files stored in Firebase. Nothing pulled the app, and Sunbird paused its service. — [9to5Google, Nov 18 2023](https://9to5google.com/2023/11/18/nothing-chats-sunbird-unencrypted-data-privacy-nightmare/); [Malwarebytes](https://www.malwarebytes.com/blog/news/2023/11/nothing-chats-pulled-from-google-play); [AppleInsider](https://appleinsider.com/articles/23/11/18/nothing-kills-imessage-bridge-because-it-profoundly-violated-user-privacy-security); [Digital Trends](https://www.digitaltrends.com/phones/sunbird-imessage-android-app-shuts-down-news/)
- **The sanctioned path, June 2026.** Apple approved Poke (The Interaction Company) as the first AI agent on Messages for Business around June 4, 2026. Reports say Apple required Poke to disclose that users are talking to an AI, provide live support when needed, and follow Apple's interface guidelines. Coverage stresses that this does not open iMessage to AI agents generally. — [9to5Mac, Jun 4 2026](https://9to5mac.com/2026/06/04/apples-messages-app-on-iphone-now-has-a-third-party-ai-agent/); [AppleInsider, Jun 4 2026](https://appleinsider.com/articles/26/06/04/first-ai-agent-for-messages-business-chat-approved-by-apple); [StartupFortune](https://startupfortune.com/apple-gives-poke-a-rare-lane-into-imessage-for-ai-agents/)
- Apple has not publicly documented whether Messages for Business threads get the same end-to-end encryption as standard iMessage. — [Gadget Hacks](https://apple.gadgethacks.com/news/third-party-ai-agent-in-iphone-messages-what-poke-reveals-about-apples-ai-strategy/)

### Inferences
- Rough enforcement risk, from evidence so far:
  - **Highest risk:** spoofing an Apple device (Beeper Mini style) or using hosted relays that do registration for you.
  - **Middle:** your own Mac running a relay (BlueBubbles, OpenClaw) at low volume. This is lower risk, but Apple has spam-flagged both Mac serials and accounts.
  - **Lowest, for Apple ID risk:** official features (Shortcuts on iPhone, Messages on your own Mac, Messages for Business agents like Poke). Messages for Business is sanctioned, but it does not send from the user's own Apple ID.
- Apple seems to enforce mainly through spam/abuse heuristics and device or registration bans, not by suing individual users. The practical risk is losing iMessage on a device or account, plus support friction, rather than legal action. This is an inference from the Beeper and BlueBubbles reports, not a stated Apple policy.
- Cloud Macs (EC2 Mac, MacStadium and similar) are license-compliant only on Apple hardware with leases of at least 24 hours. The license language centers on "developer services", so running a personal iMessage bot on a leased cloud Mac is a grey area under the SLA. The SLA text was not verified verbatim for macOS 26/27.

### Gaps
- Could not fetch the current macOS Tahoe 26 / macOS 27 SLA verbatim (apple.com blocked in session). Need to confirm the exact current leasing and virtualization wording, and whether leasing is still limited to "developer services".
- No Apple public statement found on rate limits or numeric spam thresholds for iMessage. Apple does not publish them.
- No primary Apple statement found on automation of the Messages app via AppleScript, Shortcuts or Accessibility, whether allowed or disallowed.

## Q2. Real reports (2025-2026) of Apple IDs or Macs being locked or flagged after BlueBubbles, OpenClaw, cloud Macs, or bulk sends

### Takeaway
2025-2026 evidence is anecdotal but consistent: spam flags on the Apple account and/or the Mac's serial number are the main failure mode, usually triggered by volume or by new or virtual devices. Fixing them requires Apple Support. One startup (Lindy) reports a permanent ban within about half a day of launch-day volume. Apple also makes it hard to create a second "bot" Apple ID, which complicates the commonly advised isolation pattern.

### Cited Findings
- BlueBubbles' troubleshooting docs list "account flagged as spam" as a cause of send failures. They say Apple Support may need to remove the flag, and that the Mac's serial number can also be flagged. Content comes from a search summary; a direct fetch returned HTTP 503. — [BlueBubbles docs: can't send messages](https://github.com/BlueBubblesApp/bluebubbles-docs/blob/master/server/troubleshooting-guides/cant-send-messages-from-bluebubbles.md)
- BlueBubbles server issue #757 (around Sept 2025): an account was tagged for spam after adding a new Apple device. Apple Support removed the block, but the server VM kept looping on authentication prompts. A commenter suggested Apple changed something on its back end. — [GitHub issue #757](https://github.com/BlueBubblesApp/bluebubbles-server/issues/757)
- Lindy.ai blog "iMessage API: Three Rewrites, One Apple Ban": Lindy says its Apple account was permanently banned about half a day after launch-day volume through a BlueBubbles-based bridge. It attributes the ban to undocumented Apple spam thresholds. This is a single vendor's account, seen via search summary only. — [Lindy blog](https://www.lindy.ai/blog/imessage-api-three-rewrites-one-apple-ban-and-what-actually-works)
- OpenClaw PR #153767 (Sept 20, 2026, closed unmerged):
  - The OpenClaw docs recommend a dedicated bot Apple ID or macOS user.
  - Users "have reported being stuck" creating one. Apple "only creates a new Apple Account against a phone number that is not already attached to an Apple Account", and Apple Support told the author that "Apple caps creations per device".
  - The author's own attempt failed "across several machines and two networks".
  - A Mac signed into the user's main Apple ID receives everything, because iMessage "treats every address on one account as one identity".
  - An automated review warned that iPhone Text Message Forwarding can push personal carrier SMS to the bot Mac.
  — [OpenClaw PR #153767](https://github.com/openclaw/openclaw/pull/153767)
- I found no authoritative source (Apple or OpenClaw maintainers) documenting an Apple ID ban caused specifically by OpenClaw. — [Search result summary; OpenClaw iMessage guides, e.g. openclawvps.io](https://openclawvps.io/blog/openclaw-imessage)
- Beeper (Jan 2024): Apple Support told affected users their Macs were banned from iMessage due to "spam". — [9to5Google](https://9to5google.com/2024/01/16/beeper-mac-ban-reports/)
- Apple ID lockouts also happen for opaque security reasons unrelated to automation. Users must verify identity or reset their password and lose iMessage and iCloud in the meantime. — [GSMArena](https://m.gsmarena.com/some_iphone_users_are_getting_their_apple_id_accounts_locked-news-34202.php)

### Inferences
- The mechanisms most likely to trip Apple's heuristics:
  - **Volume or bursty sends**, especially to many new recipients. The Lindy case is the clearest example.
  - **New or virtual devices registering to iMessage.** Seen in BlueBubbles #757 and the Beeper Mac bans.
  - **Unusual registration patterns.** Seen in Beeper.
- A personal assistant that sends a handful of replies a day from the user's own Mac has a much lower risk profile than a hosted multi-user relay. No source quantifies this.
- "Use a separate Apple ID" is good isolation advice, but in practice it needs a second phone number and often a second device. Korean users would need a second SIM or eSIM number. It also defeats the "send from my own Apple ID" goal.
- For hosted relays (Beeper-style cloud, Sunbird-style, any "iMessage API" startup), one Apple crackdown can cut off all users at once. These carry business-continuity risk on top of account risk.

### Gaps
- No Reddit threads from 2025-2026 were retrieved. The Reddit domain was not reached in searches.
- No reports specifically about cloud Macs (EC2 Mac, MacStadium) and iMessage bans were found.
- No 2025-2026 reports on current Beeper (Automattic) iMessage support status were found in this pass.

## Q3. Security and privacy risks of AI agents with messaging access

### Takeaway
Messaging is a textbook "lethal trifecta" channel. Untrusted senders can inject instructions into the agent's context; the agent can read private data (other chats, contacts, connected email and calendar); and it can act outward (send messages). Prompt injection via message content and metadata has been demonstrated against OpenClaw. Hosted agent services add data-retention and training exposure, and their terms can make the user legally bound by the agent's actions. Relays break iMessage's end-to-end guarantee at the relay host.

### Cited Findings
- **Prompt injection, demonstrated.** Imperva showed injections planted in message objects, such as contact names and location labels, that could compromise OpenClaw while staying invisible to the user. A fix shipped in OpenClaw 2026.4.23. Imperva calls prompt injection a largely unsolved industry-wide problem. Content comes via search summary. — [Imperva blog](https://www.imperva.com/blog/compromise-openclaw-with-prompt-injections-in-message-objects/)
- Palo Alto Networks argues that OpenClaw-style persistent memory turns injections into stateful, delayed-execution attacks: time-shifted prompt injection, memory poisoning, and logic-bomb-style triggers. It maps OWASP agentic risks where tools such as bash, file I/O, email and messaging are invoked on reasoning that includes untrusted memory. — [Palo Alto Networks blog](https://www.paloaltonetworks.com/blog/network-security/why-moltbot-may-signal-ai-crisis/)
- Academic work: one audit reported 57% prompt-injection robustness for OpenClaw in a trajectory-based security audit. A Texas A&M study analyzed 190 security advisories filed against OpenClaw. Both are preprints. — [arXiv 2603.27517](https://arxiv.org/html/2603.27517v1); [arXiv 2605.23330](https://arxiv.org/html/2605.23330v1)
- **Agent terms (Instinct).** Reviewers quote Instinct's terms as appointing it the user's agent: what it agrees to is "binding on you as if entered into directly by you", and actions "may not always be reversible". Training on user inputs and outputs is reportedly on by default under terms revised Aug 26, 2026, with opt-out at app.instinct.com/settings that applies only going forward. Earlier terms reportedly granted a perpetual, irrevocable license, which later versions removed. Vault contents are reportedly excluded from training. Payments and 1Password logins wait for user approval. Sources are secondary and disagree in places. — [eesel.ai review](https://www.eesel.ai/blog/instinct-ai-review); [Robert Youssef on X](https://x.com/rryssf/status/2113354964114473028); [notis.ai: Is Instinct safe](https://www.notis.ai/blog/is-instinct-ai-safe/); [the-ai-future review](https://the-ai-future.com/reviews/instinct-ai)
- **Poke.** Poke depends on users connecting their own accounts (email, calendar), which gives it visibility well beyond one text thread. Its messaging-infrastructure vendor Linq says Poke wanted "zero data retention" and SOC 2 compliance. That is a vendor claim. Poke's own retention policy was not found. — [Gadget Hacks](https://apple.gadgethacks.com/news/third-party-ai-agent-in-iphone-messages-what-poke-reveals-about-apples-ai-strategy/); [Linq case study](https://linqapp.com/blog/poke-customer-story)
- **End-to-end encryption.** iMessage uses PQ3, a post-quantum protocol with ongoing rekeying, where per-device keys are registered with Apple. — [Apple Security blog: iMessage PQ3](https://security.apple.com/blog/imessage-pq3/)
- **Relay breach precedent.** Sunbird shows what happens when a relay holds plaintext: messages were logged in plaintext to third-party services (Firebase, Sentry) and exposed to other users. — [9to5Google](https://9to5google.com/2023/11/18/nothing-chats-sunbird-unencrypted-data-privacy-nightmare/)
- Apple's stated reason for blocking Beeper Mini was that it cannot verify end-to-end encryption through unauthorized clients. — [MacRumors](https://www.macrumors.com/2023/12/10/apple-confirms-it-shut-down-beeper-mini/)
- **Accidental or harmful actions in the wild.** The Korean AI assistant Pickle (피클) called a gym on a user's behalf, identified itself as an AI, and was hung up on repeatedly as spam. — [Tech42](https://www.tech42.co.kr/?p=123719)

### Inferences
- Any relay or agent that reads iMessages (your Mac relay, cloud Mac, Beeper or Sunbird-style service, an LLM API) receives plaintext after decryption on an Apple device. End-to-end encryption then ends at that machine and at whichever LLM provider processes the text. The security of the whole chain becomes the weakest of: the Mac host, relay credentials (BlueBubbles server password or Firebase or ngrok URL), agent service storage, and LLM provider retention.
- Credential-storage risk depends on the option:
  - **Hosted relays** that sign into your Apple ID hold Apple ID tokens or app-specific credentials, and sometimes your password plus 2FA session. A breach exposes your whole iCloud.
  - **A self-hosted Mac relay** keeps credentials on your hardware.
  - **Messages for Business agents** (Poke) never hold your Apple ID.
- Prompt-injection scenario specific to iMessage: anyone who knows your number can text the agent. Contact names, group names and links are also attacker-controlled. An agent with "send" plus "read other chats" tools could be induced to forward private messages or send spam or phishing from your identity. Spam sends would also raise Apple ban risk, so the two risks compound.

### Gaps
- Primary Instinct and Poke terms and privacy policies could not be fetched. Their exact current training and retention clauses need direct verification.
- No public incident found (as of Dec 2026) of an AI agent being exploited via an incoming iMessage in the wild. Demonstrations exist, as in the Imperva research.

## Q4. Korea-specific considerations: PIPA, iMessage vs KakaoTalk, KakaoTalk automation policy

### Takeaway
In Korea, KakaoTalk, not iMessage, is the dominant messenger: 92.5% of adults name it their main messenger. iMessage automation therefore covers only a slice of a Korean user's real communications. KakaoTalk's operating policy explicitly bans bots and macros that abuse its protocol or API, and in Nov 2026 the AI assistant Pickle halted its KakaoTalk integration within a day amid policy concerns. Under PIPA (개인정보보호법), purely private, non-business use by an individual likely falls outside the "개인정보처리자" (personal information processor) obligations. A business or service operator processing contacts' messages through an AI does not, and the PIPC (개인정보보호위원회) is drafting agentic-AI guidance.

### Cited Findings
- **KakaoTalk dominance.** MSIT's 2025 value-added telecom survey (released June 2026, 2,500 adults) found 98.5% messenger usage, with KakaoTalk ranked first at 92.5%. — [머니투데이, 2026-06-04](https://www.mt.co.kr/tech/2026/06/04/2026060315583195840); [Daum/뉴스, 2026-06-04](https://v.daum.net/v/20260604060528598)
- KakaoTalk had 47.44 million users in July 2026 (WiseApp), with average monthly use of 10h47m, behind Instagram's 21h27m. — [search summary of WiseApp data via fnnews](https://www.fnnews.com/news/202606031841584701)
- No Korean iMessage usage-share statistic was found.
- **KakaoTalk policy.** Prohibited: "카카오톡의 프로토콜·API 등을 악용한 프로그램(봇, 매크로, 웹사이트 등)을 개발·제작하여 이를 유상 또는 무상으로 타인에게 유포·제공하는 행위" (developing bots, macros or websites that abuse KakaoTalk's protocol or API and distributing them to others, paid or free). Restrictions are temporary or permanent depending on accumulation and severity, and appeals go through customer center. Accounts "서비스 이용 목적이 아닌 자동화 수단 등을 통해 생성된" (created through automated means rather than for genuine use of the service) count as fake accounts. The latest policy PDF found takes effect 2025-09-30. — [카카오 톡세이프티: 허용하지 않는 방법에 의한 서비스 이용](https://talksafety.kakao.com/policy/stability/abnormalusage); [카카오톡 운영정책 PDF (2025-09-30)](https://t1.kakaocdn.net/talksafety/file/policy/%EC%B9%B4%EC%B9%B4%EC%98%A4%ED%86%A1_%EC%9A%B4%EC%98%81%EC%A0%95%EC%B1%85_20250930.pdf)
- In 2026, KakaoTalk accounts of personal AI-agent users were reportedly suspended. Kakao said this was "AI 에이전트 사용에 대한 조치가 아닌, 기존 이용약관에 기반한 처리 결과" (handled under existing terms of use, not a measure against AI agent use as such). — [헤럴드경제](https://biz.heraldcorp.com/article/10949303)
- **Pickle (Nov 2026).** The AI assistant Pickle paused its KakaoTalk integration about a day after launch while Kakao reviewed policy and law ("피클은 카톡 연결 일시 중단…카카오, 정책·법령 검토", i.e. Pickle suspends KakaoTalk link while Kakao reviews policy and law). Korail separately blocked macros and AI agents, including Pickle, from its booking system. — [NEWS IN SPACE](https://www.newsinspace.kr/news/articleView.html?idxno=2312); [Tech42](https://www.tech42.co.kr/?p=123719); [ZDNet Korea](https://zdnet.co.kr/view?no=20261116212708)
- **PIPA scope.** Art. 2(5) defines 개인정보처리자 as an entity or individual that processes personal information "업무를 목적으로 개인정보파일을 운용하기 위하여" (to operate personal-information files for business purposes). Supreme Court case law (2023도5226; 2024도14998, Feb 2026) distinguishes purely private-sphere processing from business-purpose processing. Exact holdings were seen only in snippets. — [국가법령정보센터 / law.go.kr](https://www.law.go.kr/LSW/flDownload.do?flSeq=143888285); [대법원 판결 PDF](https://www.scourt.go.kr/sjudge/1772688821384_143341.pdf)
- **PIPC agentic-AI work.** The PIPC said it would publish a "(가칭) 에이전틱 인공지능 개인정보 처리 안내서" (provisional title: guide on personal information processing by agentic AI). Open issues include whether each external tool call needs separate consent, how liability splits between the agent provider and external operators, and whether plugin integration counts as entrustment (위탁) or third-party provision (제3자 제공). If it is provision, a legal basis or consent is needed. A late-Nov 2026 report describes the PIPC putting "개인정보 안전핀" (personal-information safety pins) on agent permissions and controls. — [Nate/뉴스 2026-11-26](https://m.news.nate.com/view/20261126n37876); [datalaw.kr](https://datalaw.kr/posts/agentic-ai-privacy-guide-questions/); [데일리시큐](https://www.dailysecu.com/news/articleView.html?idxno=207954); [PIPC chair New Year address, 2026-01-02](https://news.nate.com/view/20260102n24313)
- **AI training exception.** A PIPA amendment creating an "AI technology development" processing exception (Art. 28-12 to 28-15) passed the National Assembly Political Affairs Committee in May 2026. One source gives effect from 2027-03-09, unverified. — [Shin & Kim newsletter](https://shinkim.com/kor/media/newsletter/pdf/3296); [datalaw.kr guide](https://datalaw.kr/guides/pipa-ai-training-exception/)

### Inferences
- An individual automating their own iMessage for personal use is likely outside PIPA's processor duties under the "business purpose" test. A startup or service offering this to users is a 개인정보처리자. That service processes non-user third parties' data (the contacts who message the user), sends it overseas to LLM providers (a cross-border transfer issue), and possibly uses it for training. It would need a legal basis, transparent notice, and processor (위탁) arrangements. This is an inference; get counsel to confirm.
- Messages from contacts can include sensitive information (민감정보, e.g. health) and resident registration numbers, which carry stricter PIPA rules. Filtering or redaction before LLM processing is advisable for any service.
- For a Korean user, an "AI that texts for me" that covers only iMessage misses most conversations. KakaoTalk automation is more relevant but carries a higher, explicit policy risk (bots and macros banned, and the Pickle precedent). Sanctioned paths are KakaoTalk Channel / 알림톡 business APIs, which are business-to-consumer, not personal-account automation.

### Gaps
- The final PIPC "에이전틱 AI 개인정보 처리 안내서" content and publication status as of Dec 2026 was not confirmed.
- No 2026 revision of the KakaoTalk operating policy was found (latest seen: effective 2025-09-30).
- No Korean data on iMessage usage share or iPhone-to-iPhone messaging share was found.
- Whether the PIPA amendment was promulgated, and its effective date, is unverified.

## Q5. Best-practice safeguards (human approval, allow-lists, rate limits, separate Apple ID, logging)

### Takeaway
Safeguards fall into three groups:
- **Ban-risk controls:** low volume, throttle bursts, avoid new-recipient blasts.
- **Security controls:** human-in-the-loop approval for every outbound send, recipient allow-lists, treating all inbound message text and metadata as untrusted, least-privilege tools.
- **Isolation:** a separate macOS user or Apple ID, where feasible, plus auditable logs with minimal retention.

Vendors already gate high-risk actions. Instinct, for example, holds payments and logins for approval.

### Cited Findings
- OpenClaw docs recommend a dedicated bot Apple ID or separate macOS user for isolation, but creating a second Apple ID is often blocked (number and device caps). — [OpenClaw PR #153767](https://github.com/openclaw/openclaw/pull/153767)
- OpenClaw setup guides recommend a dedicated Apple ID, 2FA, and not sharing one Apple ID across many devices. — [remotewebadmin.com OpenClaw iMessage setup](https://remotewebadmin.com/blog/openclaw-imessage-setup/); [openclawroadmap.com](https://openclawroadmap.com/channels-imessage.php)
- Instinct holds payments and 1Password logins for explicit user OK, a human-approval gate for high-risk actions. — [Robert Youssef on X](https://x.com/rryssf/status/2113354964114473028)
- Apple required Poke, on the sanctioned channel, to disclose it is an AI and to offer human or live support. — [StartupFortune](https://startupfortune.com/apple-gives-poke-a-rare-lane-into-imessage-for-ai-agents/)
- Palo Alto recommends treating memory and ingested content as untrusted and constraining tool invocation (the OWASP agentic mapping). — [Palo Alto Networks](https://www.paloaltonetworks.com/blog/network-security/why-moltbot-may-signal-ai-crisis/)
- The "Rule of Two" for agent security: do not combine untrusted input, access to private data, and external action in one context without a human gate. OpenClaw's typical workflows were described as violating it. — [arXiv 2603.27517 (via search summary)](https://arxiv.org/html/2603.27517v1)
- Spam flags require Apple Support to clear, so avoid triggering them. — [BlueBubbles docs](https://github.com/BlueBubblesApp/bluebubbles-docs/blob/master/server/troubleshooting-guides/cant-send-messages-from-bluebubbles.md)

### Inferences
Recommended controls, synthesized from the above:
1. **Draft-then-approve by default.** The agent drafts and the human taps to send. Auto-send only to an explicit allow-list, for example family, with low-risk templates.
2. **Recipient allow-list and no new recipients.** Block sends to numbers not already in recent threads. Never allow group-wide or bulk sends.
3. **Rate limits.** For example, a cap per hour and per day, plus a per-recipient cooldown. Apple publishes no thresholds, so stay well below "human" volumes. The specific numbers here are a recommendation, not sourced.
4. **Treat inbound content as untrusted.** Strip or neutralize instructions in message bodies, contact names and links. Never let inbound text trigger tool calls, such as forwarding other threads, without approval.
5. **Least privilege.** Separate read and send scopes. Do not connect email, calendar or payments to the same agent that ingests SMS from strangers.
6. **Isolation.** Use a dedicated macOS user, or a separate Mac, for the relay. Disable iPhone Text Message Forwarding to the bot Mac if only iMessage is wanted. Use a separate Apple ID only if one can be created legitimately (second number).
7. **Credential hygiene.** Avoid giving your Apple ID password to hosted services. Prefer self-hosted or official channels. Enable Advanced Data Protection and keep 2FA. Rotate relay server passwords and do not expose relay endpoints publicly.
8. **Logging and retention.** Keep an append-only log of every agent-sent message, with an approval record, for audit. Minimize what is retained by the agent and LLM vendor: check training opt-outs (for example, Instinct settings) and zero-retention API options.
9. **Disclosure.** Tell contacts when an AI drafts or sends messages. This mirrors Apple's Messages for Business rule and Korean expectations; the Pickle phone-call friction shows the cost of not doing so.
10. **Kill switch.** Have one-step revocation: sign out of Messages on the relay Mac, revoke app tokens, and disable the agent.

### Gaps
- No authoritative, quantified safe-send rate for iMessage exists publicly.
- Whether Apple Shortcuts "Send Message" automations can run fully unattended on the current iOS version without a confirmation prompt was not verified in this pass. Another researcher may cover official features.
