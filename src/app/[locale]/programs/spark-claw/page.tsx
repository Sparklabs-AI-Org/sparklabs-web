import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/content';

const SPARK_CLAW_URL = 'https://www.sparkclaw.co.kr';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata({
    locale,
    key: 'programsSparkClaw',
    path: '/programs/spark-claw',
  });
}

export default async function SparkClawPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const copy = content[locale];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-navy text-white">
        <div className="container-narrow relative py-14 md:py-28">
          <span className="inline-flex items-center gap-2 border border-spark-red/40 bg-spark-red/10 px-3 py-1 text-xs font-medium text-spark-red">
            <span className="h-1.5 w-1.5 rounded-full bg-spark-red animate-pulse" />
            {copy.badge}
          </span>

          <h1 className="mt-5 text-display-lg max-w-4xl leading-[1.05]">
            {copy.heroTitle}{' '}
            <span className="text-spark-red">{copy.heroTitleAccent}</span>
            {copy.heroTitleTail}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">
            {copy.heroSubcopy}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={SPARK_CLAW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-spark-pink bg-spark-pink px-7 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-white hover:border-white hover:text-ink"
            >
              {copy.ctaVisit}
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
            <a
              href={`${SPARK_CLAW_URL}/#apply`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-white/40 px-7 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-white hover:text-ink"
            >
              {copy.ctaSubscribe}
            </a>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3 border-t border-white/10 pt-8">
            {copy.heroStats.map((s) => (
              <div key={s.label}>
                <p className="text-xs uppercase tracking-[0.14em] text-white/50">
                  {s.label}
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {s.value}
                </p>
                {'note' in s && s.note && (
                  <p className="mt-1 text-sm text-white/60">({s.note})</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section">
        <div className="container-narrow">
          <span className="eyebrow">{copy.philosophyEyebrow}</span>
          <h2 className="mt-4 text-display-md text-ink max-w-4xl leading-[1.15]">
            {copy.philosophyLine1}
            <br />
            <span className="text-spark-red">{copy.philosophyLine2}</span>
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2 max-w-4xl">
            {copy.philosophyParas.map((p, i) => (
              <p key={i} className="text-ink-soft leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU GET — 6 benefits */}
      <section className="section bg-surface-subtle">
        <div className="container-narrow">
          <span className="eyebrow">{copy.benefitsEyebrow}</span>
          <h2 className="mt-3 text-display-md text-ink max-w-3xl">
            {copy.benefitsTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft leading-relaxed">
            {copy.benefitsSubcopy}
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {copy.benefits.map((b, i) => (
              <article
                key={b.title}
                className="card-light p-6 flex flex-col gap-3"
              >
                <span className="text-xs uppercase tracking-[0.14em] text-ink/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-semibold text-ink">{b.title}</h3>
                {b.value && (
                  <p className="text-xl font-semibold text-spark-red">
                    {b.value}
                    {'note' in b && b.note && (
                      <span className="ml-1.5 text-sm font-normal text-ink/50">
                        ({b.note})
                      </span>
                    )}
                  </p>
                )}
                <p className="text-xs uppercase tracking-[0.14em] text-spark-red/80">
                  {b.tag}
                </p>
                <p className="mt-1 text-sm text-ink-soft leading-relaxed">
                  {b.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 4 steps */}
      <section className="section">
        <div className="container-narrow">
          <span className="eyebrow">{copy.processEyebrow}</span>
          <h2 className="mt-3 text-display-md text-ink max-w-3xl">
            {copy.processTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft leading-relaxed">
            {copy.processSubcopy}
          </p>

          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {copy.processSteps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-2xl border border-surface-border bg-white p-6"
              >
                <span className="text-xs uppercase tracking-[0.14em] text-spark-red">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ABOUT SPARKLABS */}
      <section className="section bg-surface-subtle">
        <div className="container-narrow">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] items-start">
            <div>
              <span className="eyebrow">{copy.aboutEyebrow}</span>
              <h2 className="mt-3 text-display-md text-ink leading-[1.15]">
                {copy.aboutTitle}
              </h2>
              <div className="mt-6 space-y-4 text-ink-soft leading-relaxed">
                {copy.aboutParas.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              {copy.aboutStats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-surface-border bg-white p-6"
                >
                  <p className="text-3xl font-semibold text-spark-red">
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm text-ink-soft">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA — go to dedicated site */}
      <section className="section">
        <div className="container-narrow">
          <div className="bg-ink text-white p-10 md:p-14 relative overflow-hidden">
            <div className="relative grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] text-spark-red">
                  {copy.ctaEyebrow}
                </span>
                <h2 className="mt-3 text-display-sm leading-tight">
                  {copy.ctaTitle}{' '}
                  <span className="text-spark-red">{copy.ctaTitleAccent}</span>
                  {copy.ctaTitleTail}
                </h2>
                <p className="mt-4 text-white/70 max-w-xl leading-relaxed">
                  {copy.ctaBody}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <a
                  href={SPARK_CLAW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-spark-pink bg-spark-pink px-7 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-white hover:border-white hover:text-ink"
                >
                  {copy.ctaVisit}
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
                <a
                  href={`${SPARK_CLAW_URL}/#apply`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center border border-white/40 px-7 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-white hover:text-ink"
                >
                  {copy.ctaSubscribe}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const content = {
  ko: {
    badge: '스파크랩 · 2기 모집 12월 7일 오픈',
    heroTitle: 'AI가 ',
    heroTitleAccent: '당신의 팀',
    heroTitleTail: ' 입니다.',
    heroSubcopy:
      'Spark Claw는 에이전틱 AI 시대의 1인 및 소규모 팀 창업가를 위한 스파크랩의 첫 프로그램입니다.',
    ctaVisit: 'Spark Claw 사이트 바로가기',
    ctaSubscribe: '2기 모집 알림 받기',
    heroStats: [
      { label: '초기 투자 규모', value: '1억 원 ~ 최대 2억 원', note: 'TIPS 프로그램 연계' },
      { label: '지원 대상', value: '1인 또는 소규모 팀의 AI 창업자' },
      { label: '운영 방식', value: '100% 오프라인 세션 + AI 커뮤니티 밋업' },
    ],

    philosophyEyebrow: '01 — Philosophy',
    philosophyLine1: '뛰어난 CEO의 핵심은 팀원을 얼마나 잘 이끄느냐에 있습니다.',
    philosophyLine2: '그 팀이 AI여도 마찬가지입니다.',
    philosophyParas: [
      '기획과 개발, 마케팅, 고객 대응까지 AI 에이전트가 담당하는 시대입니다. Spark Claw는 AI를 ‘도구’가 아닌 ‘팀원’으로 활용하는 창업가를 발굴합니다.',
      'Spark Claw는 AI 네이티브 창업가 한 명 한 명에 투자하는 데서 멈추지 않습니다. 이들을 한 자리에 모아 국내에서 가장 강력한 AI 창업자 커뮤니티를 만들어갑니다. 1인 창업가에게는 동료가 곧 가장 강력한 레버리지이기 때문입니다.',
      '세상을 바꾸는 건 아이디어가 아니라 실행입니다. AI는 리서치와 개발의 장벽을 빠르게 무너뜨렸고, 이제 누구나 아이디어를 실행으로 옮길 수 있습니다.',
      'Spark Claw는 아이디어보다 실행을, 계획보다 결과를 만들어내는 빌더(Builder)에게 주목합니다.',
    ],

    benefitsEyebrow: '02 — What You Get',
    benefitsTitle: '창업 초기, 가장 필요한 것부터.',
    benefitsSubcopy:
      'Spark Claw 참여 기업의 성장을 지원하기 위해 파트너사와 함께 AI 기업 맞춤형 크레딧 혜택을 제공합니다. 팀별 크레딧 총량은 기업별 기존 사용량에 따라 달라질 수 있습니다.',
    benefits: [
      {
        title: '초기 투자',
        value: '1억 원 ~ 최대 2억 원',
        note: 'TIPS 프로그램 연계',
        tag: '투자',
        body: '집중 부트캠프를 통과한 창업가 대상 초기 투자.',
      },
      {
        title: 'AWS 크레딧',
        value: '',
        tag: 'AI 인프라',
        body: 'AI 서비스 구축과 운영을 위한 클라우드 크레딧.',
      },
      {
        title: 'Anthropic Claude 크레딧',
        value: '',
        tag: 'AI 인프라',
        body: 'Claude 기반 에이전틱 워크플로우 구축 지원.',
      },
      {
        title: 'GCP (Gemini) 크레딧',
        value: '',
        tag: 'AI 인프라',
        body: 'Google Cloud와 Gemini 모델 활용 지원.',
      },
      {
        title: 'GitHub 크레딧',
        value: '',
        tag: 'AI 인프라',
        body: '개발 협업과 AI 코딩 도구 활용 지원.',
      },
      {
        title: 'AI 창업자 커뮤니티',
        value: '',
        tag: '네트워크',
        body: '커뮤니티형 세션과 정기 오프라인 밋업 개최.',
      },
    ],

    processEyebrow: '03 — How it Works',
    processTitle: '선발은 네 단계로 진행됩니다.',
    processSubcopy:
      '이번 심사에서 투자로 이어지지 않아도, Spark Claw 커뮤니티와의 인연은 이어집니다.',
    processSteps: [
      {
        title: '온라인 지원',
        body: '모집 기간에 Spark Claw 사이트에서 지원서를 제출합니다. 2기는 12월 7일(월) ~ 12월 31일(목) 접수.',
      },
      {
        title: '서류 스크리닝',
        body: '학력·경력과 무관하게, AI를 ‘팀원’처럼 운용한 방식을 중심으로 평가합니다.',
      },
      {
        title: '집중 부트캠프',
        body: 'AI 크레딧을 제공하며, 스파크랩 파트너들과 함께하는 100% 오프라인 몰입형 부트캠프를 진행합니다.',
      },
      {
        title: '최종 투자 심사',
        body: '통과 시 초기 투자와 스파크랩 포트폴리오사와 동일한 혜택을 제공합니다.',
      },
    ],

    aboutEyebrow: '04 — About SparkLabs',
    aboutTitle: 'OpenAI, Anthropic, Perplexity에 투자한 액셀러레이터.',
    aboutParas: [
      '스파크랩은 OpenAI, Anthropic, Perplexity는 물론, 2026년 SpaceX에 합병된 xAI와 2025년 NVIDIA와 기술 라이선스 계약을 맺고 핵심 인력이 합류한 Groq에 투자한 바 있습니다.',
      '이제 스파크랩은 Spark Claw를 통해 국내 AI 분야의 우수 창업자를 선제 발굴, 육성하고자 합니다.',
    ],
    aboutStats: [
      { value: '5', label: 'OpenAI · Anthropic · Perplexity · xAI · Groq 투자 이력' },
      { value: '$50M', label: '사우디 정부와 공동 운용 AIM AI Fund' },
      { value: '300+', label: '글로벌 포트폴리오사' },
    ],

    ctaEyebrow: 'Cohort 02 · 12월 7일 오픈',
    ctaTitle: '가장 먼저',
    ctaTitleAccent: '당신에게',
    ctaTitleTail: ' 알리겠습니다.',
    ctaBody:
      'Spark Claw 2기 지원서는 12월 7일(월) 오전 10시에 열립니다. Spark Claw 사이트에서 알림을 신청하시면 오픈 소식을 이메일로 가장 먼저 안내드립니다.',
  },
  en: {
    badge: 'SparkLabs · Cohort 02 opens Dec 7',
    heroTitle: 'AI is ',
    heroTitleAccent: 'your team',
    heroTitleTail: '.',
    heroSubcopy:
      'Spark Claw is SparkLabs’ first program built for solo founders and small teams in the age of agentic AI.',
    ctaVisit: 'Visit Spark Claw site',
    ctaSubscribe: 'Get notified for Cohort 02',
    heroStats: [
      { label: 'Initial investment', value: 'KRW 100M – up to 200M', note: 'via TIPS program' },
      { label: 'Who it’s for', value: 'Solo & small-team AI founders' },
      { label: 'Format', value: '100% in-person sessions + AI community meetups' },
    ],

    philosophyEyebrow: '01 — Philosophy',
    philosophyLine1: 'The mark of a great CEO is how well they lead their team.',
    philosophyLine2: 'That holds true even when the team is AI.',
    philosophyParas: [
      'Product, engineering, marketing, customer ops — AI agents now handle it all. Spark Claw backs founders who treat AI as teammates, not just tools.',
      'Spark Claw doesn’t stop at investing in AI-native founders one by one. We gather them into the most powerful AI-founder community in Korea — because for solo founders, peers are the strongest leverage.',
      'Ideas don’t change the world; execution does. AI has torn down the walls around research and development, so anyone can now turn an idea into something real.',
      'Spark Claw backs builders: people who choose execution over ideas, and outcomes over plans.',
    ],

    benefitsEyebrow: '02 — What You Get',
    benefitsTitle: 'The things that matter most, from day one.',
    benefitsSubcopy:
      'With our partners, we offer AI credits tailored to Spark Claw companies. The total per team may vary with each company’s existing usage.',
    benefits: [
      {
        title: 'Initial Investment',
        value: 'KRW 100M – up to 200M',
        note: 'via TIPS program',
        tag: 'Capital',
        body: 'Seed investment for founders who complete the intensive bootcamp.',
      },
      {
        title: 'AWS Credits',
        value: '',
        tag: 'AI Infra',
        body: 'Cloud credits to build and run AI products.',
      },
      {
        title: 'Anthropic Claude Credits',
        value: '',
        tag: 'AI Infra',
        body: 'Support for agentic workflows built on Claude.',
      },
      {
        title: 'GCP (Gemini) Credits',
        value: '',
        tag: 'AI Infra',
        body: 'Support for building on Google Cloud and Gemini.',
      },
      {
        title: 'GitHub Credits',
        value: '',
        tag: 'AI Infra',
        body: 'Support for collaborative development and AI coding tools.',
      },
      {
        title: 'AI Founder Community',
        value: '',
        tag: 'Network',
        body: 'Community-style sessions and regular offline meetups.',
      },
    ],

    processEyebrow: '03 — How it Works',
    processTitle: 'Selection runs in four stages.',
    processSubcopy:
      'Even if this round doesn’t lead to investment, your place in the Spark Claw community continues.',
    processSteps: [
      {
        title: 'Online Application',
        body: 'Apply on the Spark Claw site while applications are open. Cohort 02 applications run Dec 7 (Mon) – Dec 31 (Thu).',
      },
      {
        title: 'Application Review',
        body: 'Background and credentials don’t matter. We focus on how you operate AI as a teammate.',
      },
      {
        title: 'Intensive Bootcamp',
        body: 'A fully in-person, immersive bootcamp with SparkLabs partners, with AI credits provided.',
      },
      {
        title: 'Final Investment Review',
        body: 'Founders who advance receive seed investment and the same benefits as every SparkLabs portfolio company.',
      },
    ],

    aboutEyebrow: '04 — About SparkLabs',
    aboutTitle: 'Investors in OpenAI, Anthropic and Perplexity.',
    aboutParas: [
      'SparkLabs has backed OpenAI, Anthropic and Perplexity, alongside xAI (merged into SpaceX in 2026) and Groq (which signed a technology licensing deal with NVIDIA in 2025, with its core team joining NVIDIA).',
      'Now, with Spark Claw, SparkLabs is going earlier: discovering and building Korea’s strongest AI-native founders.',
    ],
    aboutStats: [
      { value: '5', label: 'Backers of OpenAI · Anthropic · Perplexity · xAI · Groq' },
      { value: '$50M', label: 'AIM AI Fund co-operated with the Saudi government' },
      { value: '300+', label: 'Global portfolio companies' },
    ],

    ctaEyebrow: 'Cohort 02 · Opens Dec 7',
    ctaTitle: 'You’ll',
    ctaTitleAccent: ' be the first',
    ctaTitleTail: ' to know.',
    ctaBody:
      'Applications for Spark Claw Cohort 02 open Monday, December 7 at 10 a.m. KST. Sign up on the Spark Claw site and we’ll email you the moment they open.',
  },
} as const;
