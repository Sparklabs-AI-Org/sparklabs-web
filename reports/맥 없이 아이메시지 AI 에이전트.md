# 중고 맥미니 한 대가 아이메시지 AI 비서를 연다

**결론부터 말씀드리면, 2026년 12월 현재 맥 없이 아이폰과 윈도우 노트북만으로 "내 아이메시지 계정으로 AI가 알아서 메시지를 보내주는" 서비스는 없습니다.** ChatGPT의 Apple Messages 플러그인(2026년 8월 출시)과 Anthropic(Claude 개발사)의 "Read and Send iMessages" 커넥터는 둘 다 맥에서만 작동합니다. Poke, Instinct 같은 "문자로 대화하는 AI 비서"들은 모두 별도의 상대방 번호로 존재할 뿐, 사용자 본인 명의로 제3자에게 보내지 않습니다. 맥 없이 오늘 당장 되는 방법은 두 가지뿐입니다. 하나는 Claude 아이폰 앱이 초안을 써 주면 사용자가 직접 '보내기'를 누르는 방식이고, 다른 하나는 iOS 단축어로 "Claude 작성 → 확인 → 발송"을 한 번에 묶는 방식입니다. 둘 다 무료이고 계정 정지 위험이 사실상 없지만 완전 자동은 아닙니다. 진짜 "알아서 보내는" 비서를 원하신다면 **중고 맥미니(약 50만~100만 원)를 집에 두고 Claude 공식 아이메시지 커넥터를 연결하는 것이 가장 현실적이고 안전합니다.** 월 14만~25만 원짜리 클라우드 맥 대여보다 4개월 안팎이면 본전을 뽑고, 해외 데이터센터에서 내 애플 계정에 로그인하는 위험도 피할 수 있습니다. 다만 한국 성인의 92.5%가 카카오톡을 주 메신저로 쓰기 때문에, 아이메시지 자동화로는 실제 대화의 일부만 해결된다는 점을 먼저 감안하셔야 합니다.

## 2026년 12월, "내 계정으로 보내주는" 서비스는 전부 맥을 요구한다

시중의 AI 문자 비서는 크게 세 부류로 나뉘는데, 어느 쪽도 사용자의 조건(아이폰+윈도우, 맥 없음)을 충족하지 못합니다.

첫째, **"AI에게 문자하는" 서비스**입니다. TechCrunch가 2026년 11월 정리한 20여 개 서비스(Poke, Caddy, Tab, Tomo, Maverick 등)는 모두 AI가 자기 번호나 계정을 가진 별도 연락처로 존재합니다([TechCrunch](https://techcrunch.com/2026/11/21/all-the-ai-agents-that-can-live-in-your-text-messages/)). Poke는 2026년 6월 애플의 공식 기업용 메시지 채널(Messages for Business)에 처음 승인된 AI 비서지만, 구조상 "기업 계정"이라서 사용자 명의로 친구나 거래처에 문자를 보낼 수 없습니다([9to5Mac](https://9to5mac.com/2026/06/04/apples-messages-app-on-iphone-now-has-a-third-party-ai-agent/)). 투자 유치로 화제가 된 Instinct는 아이메시지를 내 맥에서 대신 보내는 기능을 개발 중이라는 사실이 8월 유출로 알려졌지만, 이것도 **"사용자의 맥을 통해" 보내는 방식이고 아직 정식 출시되지 않았습니다**([RuntimeWire](https://runtimewire.com/article/instinct-mac-app-imessage-local-browser-whoop)). Instinct 자체도 여전히 초대제 비공개 베타이며([TechCrunch](https://techcrunch.com/2026/11/21/all-the-ai-agents-that-can-live-in-your-text-messages/)), 한국 번호(+82) 가입 가능 여부는 확인되지 않았습니다.

둘째, **"아이메시지 API(프로그램이 메시지를 보내는 통로)"를 파는 업체들**입니다. Sendblue, Claw Messenger, Photon 같은 곳은 월 5달러~100달러 이상에 아이메시지 발송 기능을 팔지만, 발신 번호는 업체가 가진 미국 번호입니다([Claw Messenger, 업체 자료](https://www.clawmessenger.com/imessage-api)). 애플은 일반 아이메시지용 공개 API를 제공하지 않기 때문에, "내 번호"로 보내려면 결국 내 애플 계정이 로그인된 맥이 어딘가에 있어야 합니다. 맥 없이 안드로이드에서 아이메시지를 쓰게 해 준다던 Beeper Mini는 2023년 12월 출시 사흘 만에 애플에 차단당했고, 지금의 Beeper도 아이메시지 연결에는 맥이 필요합니다([TechCrunch](https://techcrunch.com/2023/12/08/apple-cuts-off-beeper-minis-access-after-launch-of-service-that-brought-imessage-to-android/), [TechCrunch](https://techcrunch.com/2023/12/19/beepers-upcoming-fix-requires-users-to-have-access-to-a-mac)).

셋째, **사용자 본인 계정으로 보내는 공식 기능**입니다. ChatGPT의 Messages 플러그인은 아이메시지를 읽고 보낼 수 있지만 **애플 실리콘 맥 전용**이고 모바일이나 웹에서는 안 됩니다([MacRumors](https://macrumors.com/2026/08/20/chatgpt-imessages-mac)). Claude의 아이메시지 커넥터와 Claude Code 아이메시지 플러그인도 맥의 메시지 앱을 조작하는 방식이라 맥이 필수입니다([claude.com](https://claude.com/connectors/read-and-send-imessages)). 맥 없이 쓸 수 있는 것은 **Claude 아이폰 앱의 "초안 작성 후 넘겨주기"** 기능뿐인데, Claude가 문자를 써서 미리보기 카드를 보여 주면 사용자가 카드를 눌러 메시지 앱을 열고 직접 '보내기'를 누르는 구조입니다([Claude 도움말](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps)). Kinship 같은 아이메시지 확장 앱도 답장을 제안해 줄 뿐 보내기는 사용자가 눌러야 합니다([App Store](https://apps.apple.com/app/id6761794321)).

애플 자체의 길도 아직 열리지 않았습니다. iOS 27에서 앱이 Siri를 통해 메시지를 보낼 수 있게 하는 개발자 기능이 공개됐고 iOS 27.3 베타(2026년 11월)에서 Siri AI 개발자 미리보기가 시작됐지만, 외부 앱 정식 등록은 **2027년 봄으로 예상된다는 보도가 하나 있을 뿐**(미검증)이며, 그때도 사용자 확인 단계가 붙을 가능성이 큽니다([Apple Developer](https://developer.apple.com/videos/play/wwdc2026/240/), [Technology.org](https://www.technology.org/2026/11/06/apple-10-k-ai-agent-risk-siri-app-intents-ios-27-3/)). 한국어 지원 여부도 확인되지 않았습니다.

## 맥 없이 오늘 바로 되는 방법은 "Claude가 쓰고 내가 누르는" 방식이다

맥이 없는 상태에서 Claude와 함께 만들 수 있는 방법은 아이폰 쪽에서 3가지, 윈도우 쪽에서 1가지입니다.

**가장 쉬운 방법은 Claude 아이폰 앱에 "김 대표님께 내일 미팅 3시로 미루자고 정중하게 문자 써 줘"라고 말하는 것입니다.** 별도 설정이 필요 없고 모든 Claude 요금제에서 되며, 탭 두 번이면 내 번호로 발송됩니다([Claude 도움말](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps)). 한계는 Claude 앱이 기존 아이메시지 대화 내용을 읽지 못한다는 점입니다. 상대가 보낸 내용을 복사해서 붙여 넣어야 맥락을 압니다.

**한 단계 위는 iOS 단축어(Shortcuts, 아이폰 기본 자동화 앱)로 "Claude에게 묻기 → 초안 확인 → 보내기"를 한 버튼으로 묶는 방법입니다.** Claude 아이폰 앱은 단축어 안에서 쓸 수 있는 "Ask Claude" 기능을 제공하므로([Claude 도움말](https://support.claude.com/en/articles/10263469-use-claude-app-intents-shortcuts-and-widgets-on-ios)), "지시 입력 → Ask Claude → 초안을 보여주고 '보내기/수정/취소' 선택 → 메시지 보내기" 순서로 만들 수 있습니다. 액션 버튼, Siri, 위젯, 뒷면 탭으로 실행할 수 있고, iOS 27에서는 단체방 발송, 받은 메시지 검색, 화면 내용 읽기 같은 기능이 추가돼 받은 메시지를 Claude에 넘기는 것도 가능해졌습니다([9to5Mac](https://9to5mac.com/2026/09/29/ios-27s-shortcuts-app-adds-35-new-improved-actions-heres-whats-new/), [MacStories](https://www.macstories.net/stories/ios-and-ipados-27-review/12/)). 단축어 설계는 Claude가 단계별로 안내해 드릴 수 있지만, 아이폰에서 버튼을 누르며 조립하는 일은 사용자가 직접 하셔야 합니다.

**완전 자동 발송도 기술적으로는 가능합니다.** iOS 17부터는 '메시지 보내기' 동작의 "작성 화면 표시"를 끄고, 자동화의 "실행 전 확인"을 끄고, 처음 실행 때 "항상 허용"을 누르면 손대지 않고도 발송된다는 설명이 있습니다([Finny 블로그, 제3자 자료로 미검증](https://getfinny.app/blog/shortcut-automation-confirm-send-message-2026)). 이를 응용하면 윈도우 노트북의 Claude가 구글 시트나 노션에 "보낼 문자 목록"을 쓰고, 사용자가 '승인' 표시를 한 줄만 아이폰이 정해진 시각마다 발송하는 "대기열 방식"을 만들 수 있습니다. 하지만 아이폰에는 외부에서 단축어를 원격 실행하는 기본 기능이 없습니다. Pushcut 같은 유료 앱의 원격 실행 서버는 **앱이 화면에 켜져 있어야만 작동**해서 개인 휴대폰에는 맞지 않습니다([Pushcut 도움말, 검색 요약](https://pushcut.io/help/automation_server)). 정해진 시각에만 실행되니 실시간성도 떨어지고, 잠금 상태에서 받는 사람을 그때그때 바꿔 보내는 동작이 안정적인지는 검증되지 않았습니다. 비개발자에게는 "실험해 볼 만한 고급 옵션" 정도로 보시면 됩니다.

**윈도우 쪽에서는 마이크로소프트의 '휴대폰과 연결(Phone Link)' 앱이 유일한 통로입니다.** 윈도우 11과 블루투스로 아이폰을 연결하면 노트북에서 내 번호로 아이메시지를 보낼 수 있습니다. 다만 **1:1 텍스트만 되고, 단체방·사진·동영상은 안 되며, 연결된 동안 주고받은 메시지만 보입니다**([MacRumors](https://www.macrumors.com/2023/04/26/microsoft-rolling-out-phone-link-imessage/), [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5777854/link-to-iphone-from-asus-vivobook)). 공식 API가 없어서 Claude가 쓰려면 화면을 보고 클릭하는 "컴퓨터 사용" 기능(Cowork, 유료 요금제)을 쓰거나, 화면 요소를 읽어 조작하는 오픈소스 도구 phonelink-mcp-server를 붙여야 합니다([Claude 도움말](https://support.claude.com/en/articles/14128542), [GitHub](https://github.com/Heartran/phonelink-mcp-server)). Anthropic은 화면 조작 방식이 "느리고 오류가 잦다"고 직접 밝히고 있습니다. 해당 오픈소스 도구는 별 1개짜리 개인 프로젝트이고, 아이폰 지원이 명시돼 있지 않으며, 윈도우가 한국어로 설정돼 있으면 화면 요소 이름이 달라 그대로는 작동하지 않을 수 있습니다(미검증). 블루투스가 끊기거나 Phone Link가 업데이트될 때마다 망가질 수 있으니 "가끔 노트북에서 한두 통 보낼 때" 정도로만 쓰시길 권합니다.

## 맥을 들이면 진짜 비서가 되고, 집에 두는 중고 맥미니가 가장 싸다

AI가 대화 내용을 읽고, 맥락을 파악해 답장을 쓰고, 승인 즉시 보내는 진짜 비서를 원하신다면 맥이 필요합니다. 선택지는 "빌리느냐, 사느냐"입니다.

**클라우드 맥 대여**는 맥미니 M4 전용 서버 기준 월 약 99~149달러(약 14만~22만 원) 수준입니다. MacStadium은 2026년 중반 M4 기본형을 월 119달러에서 149달러로 올렸고([PricingSaaS](https://pricingsaas.com/companies/macstadium)), 파리의 Scaleway는 월 149유로(약 25만 원) 또는 시간당 0.22유로(최소 24시간)입니다([Scaleway](https://scaleway.com/en/pricing/apple-silicon)). AWS의 맥 서버는 상시 가동 시 월 93만~130만 원으로 개인용으로는 비쌉니다([Vantage](https://instances.vantage.sh/aws/ec2/mac2-m2.metal)). 원화 환산은 1달러=1,450원, 1유로=1,650원 가정치입니다. 애플은 macOS 15 이상의 가상 맥에서 메시지 앱 로그인을 공식 지원하지만([Apple 지원](https://support.apple.com/en-gb/120468)), **대여한 데이터센터 맥에서 개인 아이메시지 봇을 몇 달씩 안정적으로 돌린 사례도, 정지당한 사례도 확인되지 않았습니다.** 한국에 사는 사용자가 미국이나 프랑스 데이터센터에서 주 애플 계정에 로그인하면 보안 경고나 차단이 걸릴 수 있다는 점(추론)도 부담이고, 모든 메시지와 iCloud 데이터가 남의 서버에 놓인다는 개인정보 문제도 있습니다.

**맥미니 구매**는 2026년 가격 인상으로 새 제품이 비싸졌습니다. 8월에 나온 M6 맥미니의 한국 시작가는 **149만 9천 원**으로, 이전 M4 기본형(89만 원)보다 60만 9천 원 올랐습니다([ITWorld Korea](https://www.itworld.co.kr/article/4213898/)). 중고는 M4 16GB가 약 80만~100만 원([블로그 시세 조사](https://blog.kwt.co.kr/?p=3030), [번개장터](https://m.bunjang.co.kr/keywords/Macmini)), M2 16GB가 약 50만~60만 원입니다([블로그](https://blog.kwt.co.kr/%EB%A7%A5%EB%AF%B8%EB%8B%88-%EB%8C%80%EB%9E%80-openclaw%EA%B0%80-%EB%A7%8C%EB%93%A0-ai-%EC%84%9C%EB%B2%84-%EC%8B%9C%EB%8C%80-%EB%AA%A8%EB%8D%B8%EB%B3%84-%EA%B5%AC%EB%A7%A4-%EA%B0%80%EC%9D%B4/)). AI 에이전트용 수요로 중고 매물이 몇 시간 만에 팔린다는 보고도 있습니다. 전기료는 걱정하지 않으셔도 됩니다. M4 맥미니의 대기 전력은 애플 공식 수치로 11W, 실측으로는 약 3W 수준입니다([Apple 지원](https://support.apple.com/103253), [Jeff Geerling](https://jeffgeerling.com/node/3419)). **중고 M4를 90만 원에 사면 월 22만~25만 원짜리 클라우드 맥 대비 약 4개월이면 본전**이고, 이후에도 되팔 수 있습니다. 집 인터넷(한국 IP)에서 내 아이폰과 같은 환경으로 로그인하니 계정 보안 측면에서도 유리합니다.

맥을 들인 뒤의 연결은 Claude 공식 도구로 해결됩니다. 맥에 Claude 데스크톱 앱을 깔고 "Read and Send iMessages" 커넥터를 켜면 Claude가 메시지 읽기, 연락처 검색, 보내기를 할 수 있습니다([claude.com](https://claude.com/connectors/read-and-send-imessages)). 밖에서는 아이폰 Claude 앱의 **Dispatch** 기능으로 집 맥의 Claude에게 일을 시키고, 윈도우 노트북에서는 브라우저로 맥의 Claude Code 세션에 접속하는 **Remote Control**을 씁니다([Claude 블로그](https://claude.com/blog/dispatch-and-computer-use), [Claude Code 문서](https://code.claude.com/docs/en/remote-control)). 다만 미리 알아두셔야 할 점이 있습니다. Dispatch는 아직 시험판(research preview)이고, 한 리뷰어는 성공률을 "반반"이라고 평가했습니다([MacStories](https://www.macstories.net/stories/hands-on-with-claude-dispatch-for-cowork/)). 아이메시지 커넥터를 켰는데 Cowork 세션에 나타나지 않는다는 버그 신고도 있습니다([GitHub #40703](https://github.com/anthropics/claude-code/issues/40703)). 맥은 잠자기 없이 켜 두고 Claude 앱도 실행 상태로 유지해야 합니다. 맥이 생기면 ChatGPT 맥 앱의 Messages 플러그인도 대안으로 쓸 수 있습니다.

**윈도우 PC에 맥 OS를 가상으로 설치하는 "해킨토시" 방식은 권하지 않습니다.** 맥 OS 사용권 계약은 애플 제품 외의 기기 설치를 금지하고, 아이메시지를 쓰려면 맥 일련번호를 위조해야 하며, 잘못된 인증을 반복하면 애플 계정이 아이메시지에서 차단될 수 있습니다([Wikipedia](https://en.wikipedia.org/wiki/Hackintosh), [AppleToolBox](https://appletoolbox.com/error-occurred-during-activation-for-imessage-or-facetime-on-mac/)). 중고 맥미니 값 50만 원을 아끼려고 주 계정을 걸 이유가 없습니다.

## 계정 정지는 "많이, 새 기기로, 몰아서" 보낼 때 일어난다

애플 약관에 "내 맥의 메시지 앱을 자동화하면 안 된다"는 명시적 조항은 없습니다. 다만 iCloud 약관에는 스크립트 같은 **"자동화된 수단"으로 서비스에 접근하거나 방해하지 말라**는 문구와, 반복 위반 시 계정을 해지할 수 있다는 문구가 있는 것으로 보고됩니다([Apple iCloud 약관](https://www.apple.com/legal/internet-services/icloud/us-en/terms.html), 원문 직접 확인은 못 함). 클라우드 맥 대여는 맥 OS 사용권상 최소 24시간 임대로 허용되지만 조항이 "개발자 서비스" 중심이라, 개인 아이메시지 봇 용도는 회색지대입니다([AWS 문서](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-mac-instances.html), [AppleInsider 포럼](https://forums.appleinsider.com/discussion/218743)).

실제 피해 사례를 보면 패턴이 뚜렷합니다. 2024년 1월 Beeper가 사용자의 맥을 중계기로 쓰자 애플은 일부 맥을 "스팸" 사유로 아이메시지에서 차단했습니다. 이때 막힌 것은 맥 기기였고 애플 계정 자체는 아니었습니다([9to5Google](https://9to5google.com/2024/01/16/beeper-mac-ban-reports/)). 오픈소스 중계 도구 BlueBubbles 문서는 "계정이 스팸으로 표시됨"을 발송 실패 원인으로 꼽고, 해제는 애플 고객센터를 거쳐야 한다고 안내합니다([BlueBubbles 문서](https://github.com/BlueBubblesApp/bluebubbles-docs/blob/master/server/troubleshooting-guides/cant-send-messages-from-bluebubbles.md)). AI 기업 Lindy는 출시 당일 대량 발송 후 반나절 만에 애플 계정이 영구 정지됐다고 밝혔습니다([Lindy 블로그, 업체 주장](https://www.lindy.ai/blog/imessage-api-three-rewrites-one-apple-ban-and-what-actually-works)). 정리하면 **대량 발송, 새로운(특히 가상) 기기 등록, 처음 보는 사람에게 몰아서 보내기**가 위험 신호입니다. 하루 몇 통을 내 맥에서 승인 후 보내는 개인 비서는 위험이 훨씬 낮을 것으로 보지만, 애플이 기준치를 공개하지 않아 수치로 보장할 수는 없습니다.

흔히 "봇용 애플 계정을 따로 만들라"고 하지만 현실적으로 어렵습니다. 애플은 이미 다른 계정에 묶이지 않은 전화번호로만 새 계정을 만들어 주고 기기당 생성 횟수도 제한해서, 여러 기기와 네트워크에서 시도해도 실패했다는 보고가 있습니다([OpenClaw PR #153767](https://github.com/openclaw/openclaw/pull/153767)). 같은 보고는 내 주 계정으로 로그인한 맥은 내 모든 메시지를 받는다는 점, 아이폰의 "문자 메시지 전달" 설정이 켜져 있으면 일반 문자(SMS)까지 맥으로 넘어간다는 점도 지적합니다.

보안 면에서 가장 큰 위험은 **"프롬프트 인젝션"**, 즉 받은 메시지 속에 숨은 명령에 AI가 속는 것입니다. 보안업체 Imperva는 연락처 이름이나 위치 라벨에 숨긴 명령으로 AI 비서 OpenClaw를 조종할 수 있음을 시연했습니다([Imperva](https://www.imperva.com/blog/compromise-openclaw-with-prompt-injections-in-message-objects/)). 내 번호를 아는 누구든 AI가 읽을 문장을 보낼 수 있으니, "받은 메시지에 자동 답장"과 "다른 대화 읽기"를 한 AI에 동시에 맡기면 개인 대화 유출이나 내 명의의 스팸 발송으로 이어질 수 있습니다. 내 애플 계정 비밀번호를 외부 중계 서비스에 넘기는 일은 특히 피해야 합니다. 2023년 Sunbird라는 아이메시지 중계 서비스는 "종단간 암호화"를 내세웠지만 실제로는 메시지를 암호화 없이 외부 서버에 기록하고 있었습니다([9to5Google](https://9to5google.com/2023/11/18/nothing-chats-sunbird-unencrypted-data-privacy-nightmare/)).

## 한국에서는 카카오톡이 92.5%라 아이메시지 자동화는 일부만 해결한다

과학기술정보통신부의 2025년 부가통신 실태조사(2026년 6월 발표)에서 **카카오톡은 성인 92.5%가 주 메신저로 꼽아 압도적 1위**였습니다([머니투데이](https://www.mt.co.kr/tech/2026/06/04/2026060315583195840)). 한국 내 아이메시지 사용 비중 통계는 찾지 못했지만, 거래처·직원·지인과의 업무 대화 대부분은 카톡에서 오갈 가능성이 높습니다. 아이메시지 자동화에 큰돈을 쓰기 전에 실제 대화 중 아이메시지 비중부터 확인해 보시길 권하는 이유입니다.

그렇다고 카카오톡 자동화로 방향을 틀기도 어렵습니다. 카카오톡 운영정책은 프로토콜이나 API를 악용한 봇·매크로를 명시적으로 금지하고, 위반 정도에 따라 일시 또는 영구 이용 제한을 둡니다([카카오 톡세이프티](https://talksafety.kakao.com/policy/stability/abnormalusage)). 2026년 11월에는 AI 비서 '피클'이 카카오톡 연동을 출시 하루 만에 중단했고 카카오는 정책·법령 검토에 들어갔습니다([NEWS IN SPACE](https://www.newsinspace.kr/news/articleView.html?idxno=2312), [ZDNet Korea](https://zdnet.co.kr/view?no=20261116212708)). 올해 개인 AI 에이전트 사용자의 카톡 계정이 정지됐다는 보도도 있었는데, 카카오는 AI 에이전트 자체에 대한 조치가 아니라 기존 약관에 따른 처리라고 설명했습니다([헤럴드경제](https://biz.heraldcorp.com/article/10949303)). 카톡에서 공식적으로 허용되는 자동화는 카카오톡 채널·알림톡 같은 기업용 서비스뿐이고, 개인 계정 자동화는 아닙니다.

개인정보보호법도 짚어둘 부분이 있습니다. 법은 "업무를 목적으로" 개인정보를 처리하는 자에게 의무를 지우므로, 순수 개인 용도라면 대체로 적용 밖일 것으로 보입니다([국가법령정보센터](https://www.law.go.kr/LSW/flDownload.do?flSeq=143888285)). 다만 **사업가로서 고객·거래처와의 업무 메시지를 해외 AI 서비스로 처리하면 업무 목적에 해당할 여지가 있습니다**(추론이니 필요하면 법률 자문을 받으세요). 개인정보보호위원회도 에이전트형 AI의 개인정보 처리 안내서를 준비하고 있습니다([데일리시큐](https://www.dailysecu.com/news/articleView.html?idxno=207954)). 상대방에게 AI가 초안을 쓴다는 사실을 알리는 것도 신뢰 측면에서 바람직합니다.

## 옵션별 한눈에 비교

| 옵션 | 내 번호로 발송 | 자동화 수준 | 맥 필요 | 초기 비용 | 월 비용 | 계정 정지 위험 | 보안·개인정보 위험 | 애플 약관 | 종합 평가 |
|---|---|---|---|---|---|---|---|---|---|
| ① Claude 아이폰 앱 초안 → 직접 보내기 | 예 | 낮음 (매번 2탭) | 아니오 | 0원 | Claude 요금제 | 거의 없음 | 낮음 | 문제 없음 | **지금 당장 시작** |
| ② iOS 단축어 (Ask Claude + 확인 + 보내기) | 예 | 중간 (버튼 1~2번) | 아니오 | 0원 | Claude 요금제 | 거의 없음 | 낮음 | 공식 기능 | **강력 추천** |
| ③ 단축어 대기열·완전 자동 발송 | 예 | 중상 (정해진 시각 발송, 실시간 아님) | 아니오 | 0원~앱 구입비(미검증) | 0원~ | 낮음 (소량일 때) | 중간 (잘못된 자동 발송 위험) | 공식 기능 | 실험용 |
| ④ 윈도우 Phone Link + Claude 화면 조작 | 예 (1:1 텍스트만) | 중간 | 아니오 | 0원 | Claude 유료 요금제 | 낮음 | 중간 (Claude가 PC 전체 접근) | 문제 없음 | 보조용, 불안정 |
| ⑤ 클라우드 맥 대여 + Claude 커넥터 | 예 | 높음 | 대여 | 0원 | 약 14만~25만 원 (AWS는 93만 원 이상) | 중간 (해외 데이터센터 로그인, 미검증) | 높음 (메시지·iCloud가 남의 서버에) | 회색지대 | 비추천 (짧은 시험만) |
| ⑥ 중고·신품 맥미니(집) + Claude 커넥터 | 예 | 높음 (대화 읽기·답장·발송) | 구매 | 중고 약 50만~100만 원, 신품 149.9만 원 | 전기료 연 수천~수만 원 | 낮음~중간 (소량·승인제일 때) | 중간 (집에 보관, 프롬프트 인젝션 주의) | 내 맥 자동화, 명시적 금지 없음 | **진짜 비서가 필요하면 최선** |
| ⑦ 해킨토시·윈도우 가상 맥 OS | 예 (일련번호 위조) | 높음 | 아니오 | 0원 | 0원 | **높음** | 높음 | **사용권 위반** | 금지 |
| ⑧ 업체형 아이메시지 API·중계 서비스 | 아니오 (업체 번호) 또는 내 계정 비밀번호 요구 | 높음 | 아니오 | 0원 | 약 5~100달러+ | 높음 (일괄 차단 전례) | 높음 (Sunbird 전례) | 위험 | 비추천 |
| ⑨ 애플 Siri AI·외부 앱 연동 대기 | 예 | 미정 | 아니오 | 0원 | 0원 | 없음 | 낮음 | 공식 | 2027년 봄 예상(미검증) |

비용의 원화 환산은 1달러=1,450원, 1유로=1,650원 가정입니다. Claude 요금제의 정확한 원화 가격과 Pushcut 요금은 이번 조사에서 확인하지 못했습니다.

## 추천안: 무료로 시작해 필요가 확인되면 맥미니로 간다

아래 순서대로 진행하시면 돈과 위험을 최소화하면서 필요한 만큼만 투자할 수 있습니다.

| 단계 | 시기 | 할 일 | 비용 | 넘어가는 기준 |
|---|---|---|---|---|
| 1단계 | 오늘 | Claude 아이폰 앱에 "OO에게 ~라고 문자 써 줘"라고 요청 → 카드 눌러 메시지 앱에서 보내기. 상대 메시지는 복사해 붙여 넣어 맥락 제공 | 0원 | 1~2주 써 보며 하루 몇 통을 AI에게 맡기는지 기록 |
| 2단계 | 1주 차 | Claude에게 단축어 설계를 받아 "Claude 답장" 단축어 제작: 지시 입력 → Ask Claude → 초안 확인(보내기/수정/취소) → 메시지 보내기. 액션 버튼이나 위젯에 연결 | 0원 | 탭 수가 아직 부담인지, 대화 읽기 기능이 꼭 필요한지 판단 |
| 3단계 | 2주 차 | 내 업무 대화 중 아이메시지 비중 점검. 대부분 카톡이면 여기서 멈추고 1~2단계 방식을 카톡 답장 초안에도 활용(복사해 붙여넣기) | 0원 | 아이메시지가 주요 업무 채널이고 "대화 읽고 알아서 답하기"가 필요하면 4단계 |
| (선택) | 수시 | 노트북에서 1:1 문자만 가끔 보내고 싶다면 Phone Link 연결 후 Claude Cowork에 "Phone Link에서 OO에게 보내줘"라고 요청, 보내기 전 확인 | 유료 Claude | 불안정하면 중단 |
| 4단계 | 1개월 차 | 중고 맥미니 M2 또는 M4 16GB 구입(8GB는 비추천). 집에 두고 잠자기 해제, 정전 후 자동 켜짐 설정. 내 애플 계정으로 메시지 로그인 후 시험 발송 | 약 50만~100만 원 | 맥에서 아이메시지 정상 발송 확인 |
| 5단계 | 설치 당일 | 맥에 Claude 데스크톱 설치 → "Read and Send iMessages" 커넥터 켜기 → 전체 디스크 접근·자동화 권한 허용. 아이폰은 Dispatch, 윈도우는 Remote Control로 원격 지시 | Claude 유료 요금제 | 원격 지시로 발송까지 되는지 확인 |
| 6단계 | 상시 | 안전장치: 모든 발송은 내가 승인 후, 아는 사람(허용 목록)에게만, 하루 발송 수 상한, 받은 메시지에 자동 답장 금지, 필요 없으면 아이폰 "문자 메시지 전달" 끄기, 발송 기록 보관, 문제 시 맥에서 메시지 로그아웃 | 0원 | 분기마다 점검 |

클라우드 맥은 "사기 전에 시험해 보기" 용도로도 권하지 않습니다. Scaleway에서 24시간 빌리면 약 5.3유로(약 9천 원)로 싸지만, 해외 데이터센터에서 주 애플 계정에 로그인하는 위험은 기간과 무관하게 생기기 때문입니다. 외부 중계 서비스에 애플 계정 비밀번호를 넘기는 일, 해킨토시, 카카오톡 봇은 어떤 경우에도 피하시길 권합니다.

## 결론

이번 조사가 보여 준 핵심은 **"맥이 없으면 안 된다"가 기술의 한계라기보다 애플이 의도한 설계**라는 점입니다. 애플은 Beeper Mini를 사흘 만에 막았고, 외부 AI에게는 기업용 채널(Messages for Business)과 Siri 연동이라는 통제된 문만 열어 두고 있습니다. 그래서 2027년 Siri 외부 연동이 열리더라도 "사용자 확인 후 발송"이 기본이 될 가능성이 높습니다. 결국 아이메시지 AI 비서의 현실적인 모습은 "완전 자동"이 아니라 **"AI가 읽고 쓰고, 사람이 한 번 누르는 구조"**입니다. 이 구조는 계정 정지와 프롬프트 인젝션 위험을 동시에 줄여 주는 가장 좋은 안전장치이기도 합니다.

사업가 입장에서 더 중요한 질문은 "어떻게 자동화하느냐"보다 "어느 채널을 자동화하느냐"입니다. 한국에서 업무 대화의 중심이 카카오톡이라면, 맥미니 투자는 아이메시지 비중을 확인한 뒤에 결정해도 늦지 않습니다. 무료인 1~2단계만으로도 "Claude가 쓰고 내가 보내는" 습관의 시간 절약 효과는 대부분 얻을 수 있습니다.
