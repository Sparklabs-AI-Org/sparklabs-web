# Mac-relay options for letting Claude send iMessages from the user's own Apple ID (iPhone + Windows user in Korea, Dec 2026)

Research date: 2026-12-02. Method: WebSearch only. WebFetch failed with DNS errors for mac4claw.com and docs.openclaw.ai, and Jina had no API key, so primary pages could not be opened in full. Many figures below come from search-result snippets, often from third-party price trackers, and should be checked against the live vendor page before purchase.

**FX assumptions (not sourced for Dec 2026; see Gaps):** 1 USD ≈ ₩1,450 and 1 EUR ≈ ₩1,650. Forecasts for end-2026 put USD/KRW at roughly ₩1,400–1,450 (median of IB forecasts ₩1,418.5; a PB expected ₩1,400–1,450) — [Daum/재테크 환율 전망](https://v.daum.net/v/20260105110258192), [KB Think 2026 환율 전망](https://kbthink.com/investment/issues/2026-krw-usd-outlook.html). No actual December 2026 rate was found. A month is taken as 730 hours.

---

## Q1. Cloud Macs: providers, prices, Seoul availability, and whether a personal Apple ID or iMessage works on them

### Takeaway
A dedicated cloud Mac mini costs about $99–$149/month (₩14–22만) from MacStadium, MacinCloud, Neolo or Rentamac, or about €149/month (≈₩25만) from Scaleway in Paris. AWS EC2 Mac is far more expensive to keep running all the time: about $641/month (≈₩93만) for M2 and $898/month (≈₩130만) for M4, and the first 24 hours are always billed. Apple officially supports Messages in macOS 15+ VMs on Apple silicon hosts, and vendors say a dedicated physical Mac works with a personal Apple ID. However, no independent report was found showing a long-running iMessage bot working on a rented datacenter Mac, and none showing one being banned.

### Cited Findings

**AWS EC2 Mac**
- EC2 Mac instances run on Dedicated Hosts. Billing is per second, with a **24-hour minimum allocation** before the host can be released — [Vantage/third-party summary](https://instances.vantage.sh/aws/ec2/mac2-m2.metal); [AWS EC2 Mac docs](https://docs.aws.amazon.com/en_eu/AWSEC2/latest/UserGuide/ec2-mac-instances.html).
- **mac2-m2.metal** (M2, 8 vCPU, 24 GiB) costs **$0.878/hr on-demand in us-east-1**, which makes the first 24 hours about $21.07. Sydney (ap-southeast-2) is $1.097/hr — [instances.vantage.sh](https://instances.vantage.sh/aws/ec2/mac2-m2.metal); [runs-on.com](https://go.runs-on.com/instances/ec2/mac2-m2).
- **mac-m4.metal** costs **$1.23/hr in us-east-1** (about $29.52 for the first 24 hours). It is reported at $1.353/hr in eu-west-1 (Oct 2026, per the AWS Price List API, single third-party write-up) — [instances.vantage.sh](https://instances.vantage.sh/aws/ec2/mac-m4.metal); [computingforgeeks](https://computingforgeeks.com/ec2-mac-instance/); [AWS M4 Mac announcement](https://aws.amazon.com/blogs/aws/announcing-amazon-ec2-m4-and-m4-pro-mac-instances).
- **Seoul availability is unclear, and the sources conflict.** runs-on.com lists mac2-m2.metal in 6 regions (us-east-1, us-east-2, us-west-2, ca-central-1, eu-central-1, ap-southeast-2), and Seoul is not among them — [runs-on.com](https://go.runs-on.com/instances/ec2/mac2-m2). The 2024 AWS announcement of M2 expansion lists N. Virginia, Ohio, Oregon, Frankfurt and Sydney, with no Seoul — [AWS What's New Jan 2024](https://aws.amazon.com/about-aws/whats-new/2024/01/amazon-ec2-m2-m2-pro-mac-instances-additional-regions/). By contrast, cloudprice.net lists ap-northeast-2 for mac2-m2.metal — [cloudprice.net](https://cloudprice.net/aws/ec2/instances/mac2-m2.metal). The older x86 Mac (mac1) was available in Seoul — [aws-samples getting-started](https://github.com/aws-samples/amazon-ec2-mac-getting-started/blob/main/ec2-macos.md).
- AWS's current product page lists M1, M1 Ultra, M2, M2 Pro, M4 and M4 Pro Mac instances — [AWS EC2 Mac](https://aws.amazon.com/ec2/instance-types/mac/).

**Scaleway (Paris)**
- The Mac mini M4 (M4-S: 16 GB / 256 GB) costs **€0.22/hr or €149/month**. The M4-M (32 GB / 1 TB) is €0.29/hr or €199/month, and the M4 Pro M4-XL (64 GB / 2 TB) is €0.49/hr or €335/month. All have a 24-hour minimum and are hosted in Paris — [Scaleway Apple silicon pricing](https://scaleway.com/en/pricing/apple-silicon); [Scaleway FR pricing](https://www.scaleway.com/fr/tarifs/apple-silicon/); [Scaleway M4 news](https://scaleway.com/en/news/apple-mac-mini-m4-as-a-service-with-scaleway). The pages are undated, so 2026 currency is unconfirmed.

**MacStadium**
- According to PricingSaaS, prices rose between March and June 2026. The **M4.S went from $119 to $149/month**, the M4.M from $199 to $249, and the M4.L from $299 to $349 — [PricingSaaS MacStadium](https://pricingsaas.com/companies/macstadium); [2026Q2 diff](https://pricingsaas.com/companies/macstadium/diffs/2026Q2). One snippet from MacStadium's own page shows $109 for an M4.S, which conflicts with this — [macstadium.com/pricing](https://macstadium.com/pricing).
- MacStadium data centers are in Las Vegas, Atlanta and Dublin, with no Asia location found — [BusinessWire 2024](https://www.businesswire.com/news/home/20240919645569/en).

**MacinCloud and other low-cost dedicated hosts**
- A competitor's page says **MacinCloud Dedicated M4 costs $124.99/month ($1,249/year)**, M2 costs $99/month, and shared "managed" plans cost about $25–29/month (as of June 2026). The same competitor claims MacinCloud's Dedicated plan is still an Intel VMware machine. This is unverified rival marketing — [rentamac.io alternatives](https://rentamac.io/macincloud-alternatives/); [Green Mini vs MacinCloud](https://www.greenmini.nl/compare/macincloud-alternative/).
- Neolo lists a dedicated M4 Mac at $99.99/month — [Neolo](https://www.neolo.com/usa/mac-mini-hosting/). Rentamac lists $99/month and announced a price rise from Sept 1, 2026. Its pricing page also said "All instances are currently allocated" — [rentamac.io/pricing](https://rentamac.io/pricing/).
- No info was found on "Flow" Mac hosting.

**Can you sign into iMessage with a personal Apple ID on a cloud Mac?**
- Apple officially supports iCloud and Apple Account sign-in in **macOS 15+ VMs on Apple silicon hosts that also run macOS 15+**. Apple's support page says Messages, FaceTime and most iCloud features work in the VM, though iCloud Backup does not. The VM must be freshly built from a macOS 15 installer, because upgraded older VMs cannot sign in — [Apple Support "Use iCloud on a virtual machine"](https://support.apple.com/en-gb/120468); [Apple developer docs](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.md); [MacRumors 2024](https://www.macrumors.com/2024/06/20/macos-sequoia-adds-icloud-support-vms/).
- Before macOS 15, Apple ID login failed in Apple silicon VMs, and HN commenters called this a deliberate Apple limitation — [Apple Dev Forums thread 707682](https://developer.apple.com/forums/thread/707682?answerId=790410022); [Hacker News](https://news.ycombinator.com/item?id=36889972).
- A **Managed Apple Account** signed into iMessage on bare metal but failed inside a macOS VM on the same hardware. A regular personal Apple ID worked in the VM — [Jamf Community](https://community.jamf.com/general-discussions-2/managed-apple-id-works-for-imessage-on-bare-metal-but-fails-in-macos-vm-same-hardware-58672).
- A Mac-cloud vendor guide says a dedicated physical Mac works with your own Apple ID, while iMessage "is unreliable" in a VM. It labels MacStadium as a datacenter IP and AWS as an AWS IP. This is vendor marketing, and the page could not be opened — [mac4claw.com guide (snippet only)](https://mac4claw.com/guides/best-mac-cloud-hosting).
- Apple can block an Apple ID from iMessage or FaceTime on a specific Mac on its servers if it suspects account compromise. A block can be tied to the ID plus the device serial, and repeated activation attempts with invalid identifiers may get the Apple ID blocked from iMessage entirely — [AppleToolBox](https://appletoolbox.com/error-occurred-during-activation-for-imessage-or-facetime-on-mac/); [Apple Community thread](https://discussions.apple.com/thread/8456396).
- No independent evidence (Reddit or news) was found of Apple systematically blocking iMessage on datacenter IP ranges or flagging accounts for using cloud Macs. No first-hand reports of iMessage bots running long-term on Scaleway, MacStadium or EC2 were found either — [search summary; Jamf/HN results above].

### Inferences
- In practice, the cheapest always-on cloud option is a ~$99–149/month dedicated M4 from MacStadium, MacinCloud, Neolo, Rentamac or Scaleway, at ≈₩14–25만/month. AWS EC2 Mac at ≈₩93–130만/month only makes sense for short tests, such as one 24-hour trial at ≈₩3–4.3만.
- Latency from Korea is not critical for sending iMessages, so US or Paris hosts are fine. The more important factor is that the account owner, who lives in Korea, would be signing into their Apple ID from a foreign datacenter IP. That pattern could trigger Apple's 2FA or security prompts or a server-side block. This is inferred from the AppleToolBox block description and is not confirmed for cloud Macs.
- When renting, prefer a dedicated bare-metal Mac (Scaleway, MacStadium bare metal, EC2) or a macOS 15+ VM on an Apple silicon host. Avoid Intel VMware-based plans and shared or "managed" plans: you would share the machine with others, and Apple ID sign-in may not work.
- Signing a primary personal Apple ID into a machine whose disk the provider can access is a privacy and security tradeoff. Every iMessage, iCloud Keychain item and photo synced there sits in a datacenter.

### Gaps
- No official AWS confirmation of whether mac2-m2 or mac-m4 is offered in Seoul (ap-northeast-2), and no Seoul price.
- The live MacStadium and MacinCloud pricing pages could not be fetched, so the $109 vs $149 conflict is unresolved, as is the claim that MacinCloud is Intel.
- No first-hand reports of Apple banning or flagging accounts that use iMessage from cloud Macs, and none of success over months.
- It is unverified whether SIP can be disabled on cloud Macs, which BlueBubbles' Private API needs. AWS has had a documented SIP-configuration procedure for EC2 Mac, but this was not verified in this research.

---

## Q2. Buying a Mac mini in Korea (new and used) as an always-on home server, and its power draw

### Takeaway
New Mac mini prices in Korea jumped in 2026: the base model went from ₩89만 (M4) to **₩149.9만 (M6, Aug 2026)**, and the M4 is no longer sold at the Apple Store. Used M4 16GB/256GB units trade around **₩80–100만** (32GB: ₩160–215만), and used M2 16GB units around ₩50–60만. Demand from OpenClaw/AI-agent buyers is pushing used prices up. Idle power is only about 3–11 W, so electricity is a trivial cost. A used Mac mini pays for itself against a ~₩14–25만/month cloud Mac in roughly 4–6 months.

### Cited Findings
- Apple announced a new **M6 Mac mini on Aug 25, 2026**. The Korean starting price is **₩1,499,000**, up from ₩890,000 for the M4 base, a rise of ₩609,000 with unchanged base memory and storage. The US starting price went from $599 to $899. Korean pre-orders opened Aug 27 and shipping began Sept 22 — [wikidocs/openwiki blog, 2026-08-26](https://wikidocs.net/blog/@openwiki/29551/); [ITWorld Korea](https://www.itworld.co.kr/article/4213898/); [Macworld](https://macworld.com/article/3220063/apple-launches-new-m6-mac-mini-with-another-price-hike.html).
- Apple had already raised prices on all Macs, iPads and other products on June 25, 2026, which press attributed to DRAM/NAND costs driven by AI datacenters — [MacRumors 2026-06-25](https://macrumors.com/2026/06/25/apple-explains-why-it-raised-prices/); [TechRepublic](https://www.techrepublic.com/article/news-apple-price-hikes-june-2026/).
- In the US, the $599 M4 Mac mini sold out and was resold above retail on eBay, linked to AI-agent demand — [TechRepublic](https://www.techrepublic.com/article/news-apple-mac-mini-ai-ebay-markups/).
- **Used M4 prices in Korea** (blog survey of 중고나라/당근 listings, Oct 2026): 16GB about ₩80–95만 and 32GB about ₩160–215만. The blog also notes M4 and M4 Pro have been discontinued from the Apple Store — [blog.kwt.co.kr](https://blog.kwt.co.kr/?p=3030); [blog.kwt.co.kr (Oct 2026 tag page)](https://blog.kwt.co.kr/tag/ollama/).
- A community post from July 2026 says the 16GB/256GB M4 had traded around ₩90만 and was rising after the new-model price hike, with one listing at ₩115만 — [Damoang](https://damoang.net/free/6611338).
- Bunjang listings: M4 16GB/256GB at ₩950,000 and ₩1,000,000 (bought Feb 2026); M4 32GB/256GB at ₩1,750,000–2,000,000 (asking prices) — [Bunjang search](https://m.bunjang.co.kr/keywords/Macmini).
- A blog recommends a used M2 16GB at about **₩50–60만** as the value pick and advises against an M1 8GB because macOS itself uses 4–5 GB. It reports Mac mini listings on Bunjang and Joonggonara vanishing within hours, which it attributes to bulk buying for OpenClaw — [blog.kwt.co.kr OpenClaw Mac mini guide](https://blog.kwt.co.kr/%EB%A7%A5%EB%AF%B8%EB%8B%88-%EB%8C%80%EB%9E%80-openclaw%EA%B0%80-%EB%A7%8C%EB%93%A0-ai-%EC%84%9C%EB%B2%84-%EC%8B%9C%EB%8C%80-%EB%AA%A8%EB%8D%B8%EB%B3%84-%EA%B5%AC%EB%A7%A4-%EA%B0%80%EC%9D%B4/).
- Apple Korea sells refurbished M2 Mac minis. The product page exists, but its price was not captured — [Apple KR refurbished M2 Mac mini](https://www.apple.com/kr/shop/product/G16L7KH/A/리퍼비쉬-mac-mini-apple-m2-칩-모델8코어-cpu-및-10코어-gpu).
- **Power consumption:** Apple's official figure for the base M4 Mac mini (16GB/256GB) is **11 W idle** (at the wall, including PSU losses) and 85 W at CPU max — [Apple Support 103253](https://support.apple.com/103253). ENERGY STAR lists 2.8 W short idle, 2.4 W long idle and 0.6 W sleep — [ENERGY STAR](https://www.energystar.gov/productfinder/product/certified-computers/details/4513878). Jeff Geerling measured about 3 W idle on a stock unit — [jeffgeerling.com](https://jeffgeerling.com/node/3419).

### Inferences
- At 3–11 W continuous, a Mac mini uses about 26–96 kWh/year. At an assumed Korean residential rate of ₩150–300/kWh (unsourced), that is roughly ₩4,000–29,000 per year, which is negligible.
- Break-even example: a used M4 16GB at ~₩90만 vs Scaleway M4-S at ~₩25만/month, or MacStadium M4.S at ~₩21.6만/month, pays back in ~4 months. A used M2 16GB at ~₩55만 pays back in ~2.5 months. Over 12 months, buying is clearly cheaper, and the Mac keeps resale value.
- A home Mac in Korea signs into iMessage from a Korean residential IP, like the user's own devices. That avoids the datacenter-IP and foreign-sign-in risk of a cloud Mac and keeps message data at home.
- Any Apple-silicon Mac mini works for this, since iMessage relay doesn't need much power. 8GB M1 is tight if Claude Desktop and other apps also run on it, so 16GB is the safer choice.
- Home-server setup basics: set the Mac to never sleep (System Settings > Energy, "Prevent automatic sleeping" / "Start up automatically after a power failure"), enable auto-login for the Messages user, and add remote access for administration from Windows (Screen Sharing/VNC, Chrome Remote Desktop, or SSH over Tailscale). Tailscale-over-SSH is the pattern OpenClaw's docs describe for a remote imsg host — [search summary of OpenClaw docs](https://docs.openclaw.ai/channels/imessage-from-bluebubbles).

### Gaps
- No actual 당근마켓 completed-sale data was found; the figures are blog surveys and asking prices.
- No current used price for M1 8GB was found.
- The Apple Korea refurbished M2 price was not captured, and no current Apple KR page price was verified directly.
- The Korean electricity tariff for Dec 2026 was not researched.

---

## Q3. Software on the Mac to send iMessages programmatically

### Takeaway
There are four layers of tooling. (1) Plain AppleScript (`osascript`) to the Messages app needs only Automation permission. (2) Ready-made MCP servers use AppleScript to send and read `~/Library/Messages/chat.db`, which requires Full Disk Access. These include Anthropic's official "Read and Send iMessages" connector and imessage plugin, `mac_messages_mcp`, and `imessage-max`. (3) BlueBubbles Server provides a REST API plus webhooks. Its advanced "Private API" features (typing indicators, reactions, creating new chats) require disabling SIP. (4) OpenClaw's iMessage channel, which in 2026 reportedly moved to its own `imsg` tool and dropped BlueBubbles. All of these need a real macOS session signed into Messages with the Apple ID.

### Cited Findings
- **Anthropic "Read and Send iMessages" connector** (macOS, from Anthropic's marketplace). Its tools are `send_imessage`, `search_contacts`, `read_imessages` and `get_unread_imessages`. It uses macOS automation to drive Messages and requires explicit permission through macOS security prompts before accessing Messages or Contacts — [claude.com connector page](https://claude.com/connectors/read-and-send-imessages); [marketplace listing](https://claude.com/marketplace/connectors/read-and-send-imessages).
- **Anthropic "imessage" plugin (Claude Code).** Setup: grant your terminal Full Disk Access in macOS System Settings, then run `/imessage:configure` for guided setup — [claude.com/plugins/imessage](https://claude.com/plugins/imessage).
- Known issues: the desktop extension (`ant.dir.ant.anthropic.imessage`) runs via node, and early versions needed **node** granted Full Disk Access, not just Claude; this was reportedly fixed after v0.1.11 — [claudeissues #21737](https://claudeissues.com/issue/21737-docs-imessage-extension-error-message-should-specify-that-node-needs-full-disk-a). Other reports: "Cannot access Messages database" despite Full Disk Access — [claudeissues #32999](https://claudeissues.com/issue/32999-bug-imessage-mcp-tools-fail-with-cannot-access-messages-database-despite-full-di); and the iMessage extension enabled in Cowork settings but not appearing in session tools — [claudeissues #40703](https://claudeissues.com/issue/40703-bug-imessage-mcp-extension-enabled-in-cowork-settings-but-never-appears-in-sessi).
- **Open-source MCP servers:** `mac_messages_mcp` (carterlasalle) needs Full Disk Access to read. To send, the Mac must be signed into Messages and the launching app needs permission to automate Messages, and macOS may separately prompt for Contacts — [GitHub mac_messages_mcp](https://github.com/carterlasalle/mac_messages_mcp); [Claude Marketplaces listing](https://claudemarketplaces.com/mcp/carterlasalle/mac_messages_mcp). Others include `imessage-max` on PyPI, whose Claude Desktop helper runs via a bundled uv binary, so macOS privacy grants are attributed to it — [PyPI imessage-max](https://pypi.org/project/imessage-max); [imessage-mcp (adelaidasofia)](https://claudemarketplaces.com/mcp/adelaidasofia/imessage-mcp); [Apple Messages MCP on Glama](https://glama.ai/mcp/servers/raiscavad4).
- **BlueBubbles Server.** The Private API requires disabling System Integrity Protection (`csrutil disable` from Recovery). There are separate procedures for VMs and Hackintoshes, where SIP may be only partly disabled — [BlueBubbles Private API install](https://docs.bluebubbles.app/private-api/installation); [Disabling SIP on unofficial Macs](https://docs.bluebubbles.app/server/advanced/disabling-sip-on-unofficial-macs-for-the-private-api). Since v1.8.0 the server injects the helper into Messages itself, with no MacForge needed, and the minimum is High Sierra — [v1.8.0 release](https://github.com/BlueBubblesApp/bluebubbles-server/releases/tag/v1.8.0). A user on macOS 26 with an M4 Mac mini reported Private API problems — [GitHub issue #755](https://github.com/BlueBubblesApp/bluebubbles-server/issues/755). The REST/web API must be enabled with a password, and some actions, such as starting a chat with a new handle, require the Private API — [OpenClaw BlueBubbles doc mirror](https://cdn.jsdelivr.net/npm/openclaw-cn-termux@0.2.0/docs/channels/bluebubbles.md).
- Apple reported a user unable to disable SIP on a "macOS 27 Beta 1" (dev-forum thread), which would be a risk for Private API tools on future macOS versions — [Apple Dev Forums 831307](https://origin-devforums.apple.com/forums/thread/831307).
- **OpenClaw iMessage channel.** Per the official docs (search snippet), iMessage now runs only through the `@openclaw/imessage` plugin, which drives the `imsg` tool installed on the Mac that runs Messages.app. A 2026 guide says OpenClaw removed BlueBubbles support (migrate to `channels.imessage`), while older guides still describe BlueBubbles webhooks. `imsg` needs Full Disk Access for Terminal. Guides recommend a dedicated macOS user signed into Messages with the "agent" Apple ID. Remote setups run imsg over SSH, for example over Tailscale, to the Mac — [OpenClaw docs "Coming from BlueBubbles"](https://docs.openclaw.ai/channels/imessage-from-bluebubbles); [Claw Messenger 2026 guide](https://www.clawmessenger.com/blog/openclaw-imessage-setup-guide); [claudemarket.ai guide](https://www.claudemarket.ai/blog/openclaw-imessage-setup); [stack-junkie BlueBubbles guide](https://www.stack-junkie.com/blog/openclaw-imessage-bluebubbles-setup-guide). The OpenClaw Private API page says some features also need SIP off and library validation/AMFI disabled — [OpenClaw private-api (snippet)](https://docs.openclaw.ai/channels/imessage/private-api).
- The mautrix "Barcelona" iMessage bridge also has a macOS-without-SIP setup — [docs.mau.fi](https://docs.mau.fi/bridges/go/imessage/mac-nosip/setup.html).

### Inferences
- For "Claude sends an iMessage," the simplest stack needs no SIP changes: the official Anthropic connector or plugin, or `mac_messages_mcp`, using AppleScript plus Automation and Full Disk Access permissions. That works on a cloud Mac too. BlueBubbles' basic REST send via AppleScript also works without SIP. SIP-off Private API features are a nice-to-have and add security and compatibility risk, especially on new macOS versions and on rented Macs where Recovery-mode access may not be possible.
- A plain `osascript -e 'tell application "Messages" to send "hi" to buddy "+8210..." of (service 1 whose service type is iMessage)'` style call is what most of these MCP servers wrap. This is inferred from the "uses macOS automation to drive Messages" descriptions; exact syntax was not sourced.
- Mac Shortcuts ("Send Message" action) can also be triggered via the `shortcuts run` CLI. This is general knowledge and not verified in this research.

### Gaps
- The full OpenClaw docs could not be fetched (DNS failure), so the "BlueBubbles removed" claim rests on third-party guides plus a docs snippet.
- No Apple statement was found on whether automated iMessage sending violates the Apple Media Services/iCloud terms, or on rate limits and spam flagging for programmatic sends.
- `shortcuts run` and the exact AppleScript syntax were not verified against a source.

---

## Q4. How Claude connects to the Mac and is controlled from iPhone or Windows (plus ChatGPT comparison)

### Takeaway
Claude has to run on the Mac, or reach it, because the iMessage tools are local macOS tools. There are three realistic paths. (a) **Claude Desktop on the Mac with the iMessage connector, driven from iPhone via Cowork Dispatch.** The Mac must stay awake with the Claude app open, and Dispatch is a Pro/Max research preview. (b) **Claude Code on the Mac with the imessage plugin plus Remote Control**, steered from claude.ai/code in a Windows browser or from the Claude iOS app. (c) **OpenClaw or a BlueBubbles gateway on the Mac**, with Claude as the model and the user messaging it via iMessage or another channel. ChatGPT's Mac app has had a first-party Messages plugin since Aug 20, 2026, but only on Apple-silicon Macs, which still requires a Mac.

### Cited Findings
- **Remote Control** connects claude.ai/code or the Claude mobile app to a Claude Code session running on your own machine, which stays local. Start it with `claude --remote-control` (`--rc`) or `/remote-control`, or from the Desktop app or VS Code. Connect via the session URL, a QR code, or the session list. The computer must stay on with the claude process running — [Claude Code Remote Control docs](https://code.claude.com/docs/en/remote-control). A MacStories reviewer says the session ends if the network drops for more than about 10 minutes — [MacStories](https://www.macstories.net/stories/hands-on-with-claude-code-remote-control/).
- Claude Code on the web ("cloud sessions") runs on Anthropic's infrastructure without your local environment, which is a separate feature from Remote Control — [Claude Code on the web docs](https://code.claude.com/docs/en/claude-code-on-the-web).
- **Cowork Dispatch** (research preview, launched around March 17, 2026) pairs the Claude mobile app with the Mac app by QR code. It lets you message Claude from your phone to work on the desktop "using your local files, connectors, plugins, and apps." It requires the Mac to be awake with the Claude app open, is for Pro/Max, and asks for approval before sensitive actions — [Claude blog: Dispatch and computer use](https://claude.com/blog/dispatch-and-computer-use); [Dispatch tutorial](https://claude.com/resources/tutorials/dispatch-in-claude-cowork); [MacRumors 2026-03-24](https://macrumors.com/2026/03/24/claude-use-mac-remotely-iphone). Hands-on reliability was mixed: "about a 50/50 shot" in one review — [MacStories Dispatch hands-on](https://www.macstories.net/stories/hands-on-with-claude-dispatch-for-cowork/).
- A reported bug says the iMessage MCP extension, though enabled in Cowork settings, never appeared in Cowork session tools. This is relevant to the Dispatch-plus-iMessage path — [claudeissues #40703](https://claudeissues.com/issue/40703-bug-imessage-mcp-extension-enabled-in-cowork-settings-but-never-appears-in-sessi).
- A third-party playbook documents using Claude with Apple iMessage on macOS for CRM note entry (Mar 2026) — [solanasis playbook](https://solanasis-docs.pages.dev/playbooks/claude-imessage-crm-access-research-playbook-handoff-2026-03-20).
- **ChatGPT Messages plugin.** Announced Aug 20, 2026 in the ChatGPT Mac app, it reads and searches iMessage, SMS and RCS on the Mac and can prepare and send via Messages with approval. It works on **Apple silicon only** and is not available in web or mobile ChatGPT or the Codex CLI. Reports conflict on whether it is limited to "ChatGPT Work"/Codex mode. Commentators note Apple could block it, as it did Beeper Mini — [MacRumors 2026-08-20](https://macrumors.com/2026/08/20/chatgpt-imessages-mac); [9to5Mac](https://9to5mac.com/2026/08/20/chatgpt-update-adds-apple-messages-integration-on-mac/); [Engadget](https://engadget.com/2241390/openai-chatgpt-imessage-integration); [Tom's Guide](https://www.tomsguide.com/ai/chatgpt-just-pulled-ahead-of-claude-with-this-new-apple-messages-feature).

### Inferences
- **Recommended Claude path for this user:**
  1. Put a Mac (home or cloud) online, signed into Messages with the user's Apple ID. Confirm iMessage works by sending a test from the Mac.
  2. Install Claude Desktop on the Mac and enable the "Read and Send iMessages" connector. Grant Full Disk Access and Automation to Claude (and node/uv if prompted), then restart Claude.
  3. Daily control: from iPhone, use Claude app → Dispatch (Cowork). From Windows, use claude.ai/code to reach a Remote Control session of Claude Code running on the Mac with the imessage plugin. For a fallback, use a remote desktop (VNC, Screen Sharing, Chrome Remote Desktop) into the Mac.
  4. Keep the Mac awake and auto-logged-in, and keep the Claude app or the `claude --rc` process running. Consider a launch agent or `tmux` so the process restarts after reboots.
- Claude for Windows cannot send iMessages itself. The Windows laptop is only a remote control or terminal for the Mac.
- On a cloud Mac with a GUI session (Scaleway, MacStadium and EC2 all give VNC/ARD access), the same steps apply. Network latency to Paris or the US is irrelevant for this workload.

### Gaps
- No official Anthropic doc was found stating whether the iMessage connector works inside Cowork/Dispatch today; there is an open bug report.
- Plan requirements (Pro vs Max) for Dispatch and Remote Control as of Dec 2026 were not confirmed beyond the March 2026 reports.
- Whether Claude Code on the web (cloud) can attach a user's Mac folder via Remote Control was not verified against public docs in this research.

---

## Q5. macOS VMs on Windows (Hackintosh / OSX-KVM): legality and whether iMessage works

### Takeaway
Running macOS on non-Apple hardware, including VMware or QEMU/OSX-KVM on a Windows PC, violates Apple's macOS license, which limits installation to "Apple-branded" computers. iMessage on such setups requires spoofing a valid Mac serial number and hardware identifiers, and invalid or repeated activation attempts can get the Apple ID blocked from iMessage. Since the goal is to use the user's primary Apple ID, this is the highest-risk option and is not recommended.

### Cited Findings
- The macOS license bars installing macOS on any non-Apple-branded computer, or enabling others to do so — [Apple Discussions 7551773](https://discussions.apple.com/thread/7551773); [Wikipedia: Hackintosh](https://en.wikipedia.org/wiki/Hackintosh). Virtualization is permitted only on genuine Apple hardware, for personal use, according to Apple Community replies — [Apple Discussions 250646417](https://discussions.apple.com/thread/250646417). Wikipedia notes that commercially circumventing macOS's hardware checks is restricted under the US DMCA — [Wikipedia: Hackintosh](https://en.wikipedia.org/wiki/Hackintosh). One low-authority post claims macOS VMs on non-Apple hardware violate both the EULA and the DMCA — [hackmd](https://hackmd.io/@Ronnieftd/rJGgE9AlGg).
- Hackintosh guides exist specifically to "fix iMessage and iCloud," meaning it doesn't work out of the box — [RampageDev guide](https://rampagedev.com/guides/icloud-and-imessages-guide/9/). iMessage activation checks hardware identifiers and cryptographic tokens with Apple's servers, and repeated attempts with invalid identifiers may block the Apple ID from iMessage entirely — [AppleToolBox](https://appletoolbox.com/error-occurred-during-activation-for-imessage-or-facetime-on-mac/).
- Beeper's mac-registration-provider, which generates iMessage registration data from a real Mac, only works on specific macOS versions. Apple shut down Beeper Mini's iMessage access in 2023 — [GitHub beeper/mac-registration-provider](https://github.com/beeper/mac-registration-provider); [Digit on Beeper precedent](https://www.digit.in/news/general/openai-chatgpt-can-now-read-and-send-imessages-on-mac-may-raise-concerns-for-apple-here-is-why.html).

### Inferences
- A legal VM route exists only on Apple hardware: a macOS 15+ VM on an Apple-silicon Mac, which Apple supports for Messages. That doesn't help a user with no Mac.
- Given a used M2 16GB at ~₩55만, the cost saved by Hackintosh or OSX-KVM is small compared with the EULA violation, instability, and risk of an iMessage block on the user's main Apple ID.

### Gaps
- No 2026 first-hand reports were found of OSX-KVM iMessage success or bans.
- Korean legal treatment of EULA violations was not researched.

---

## Summary comparison table (for the report writer; derived from the findings above)

| Option | Upfront | Monthly | KRW/month (approx) | Region / IP | iMessage with own Apple ID | Notes |
|---|---|---|---|---|---|---|
| Used Mac mini M2 16GB (home) | ₩50–60만 | electricity only (3–11 W) | ~₩300–2,500 | Korean home IP | Yes (bare metal) | Cheapest; best privacy |
| Used Mac mini M4 16GB (home) | ₩80–100만 | electricity only | ~₩300–2,500 | Korean home IP | Yes | Good resale; prices rising |
| New Mac mini M6 (Apple KR) | ₩149.9만 | electricity only | ~₩300–2,500 | Korean home IP | Yes | 2026 price hike |
| Scaleway M4-S (Paris) | — | €149 (€0.22/h, 24h min) | ~₩25만 | FR datacenter | Likely (dedicated); unverified for bots | Hourly test possible |
| MacStadium M4.S | — | $149 (was $119 before mid-2026) | ~₩21.6만 | US/IE datacenter | Likely; unverified | Monthly |
| MacinCloud Dedicated M4 | — | $124.99 (3rd-party claim) | ~₩18만 | US datacenter | Unclear (claims of Intel VMware) | Verify hardware |
| Neolo / Rentamac M4 | — | $99–99.99 | ~₩14.4만 | US datacenter | Likely; unverified | Rentamac stock-limited |
| AWS EC2 mac2-m2.metal | 24h min ≈ $21 | $0.878/h ≈ $641 | ~₩93만 | US/EU/Sydney; Seoul unconfirmed | Likely (bare metal); unverified | Only for short tests |
| AWS EC2 mac-m4.metal | 24h min ≈ $29.5 | $1.23/h ≈ $898 | ~₩130만 | us-east-1; Seoul unconfirmed | Likely; unverified | Expensive |
| Hackintosh / OSX-KVM on Windows | ₩0 | ₩0 | ₩0 | Korean home IP | Requires spoofed serials; ban risk | Violates macOS EULA |

(KRW conversions use the assumed ₩1,450/USD and ₩1,650/EUR. The electricity range assumes ₩150–300/kWh, which is unsourced.)
