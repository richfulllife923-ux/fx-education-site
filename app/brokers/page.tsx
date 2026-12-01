import { ArrowUpRight, Building2, ShieldAlert } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeading from "@/components/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "FX会社を選ぶ",
  description: "FX会社の取引環境やサービス内容を比較し、自分の取引方法に合ったサービスを選ぶためのTUTTOガイド。",
  path: "/brokers",
});

const BROKERS = [
  {
    name: "Vantage Trading",
    href: "https://www.vantagetradings.com/open-live-account/?utm_source=promo&utm_medium=social&utm_campaign=RAF&utm_term=NA&utm_content=NA&c=yLNWzY8SMiiQdekrxIQBUQ==",
    cta: "Vantage Tradingを見る",
    tone: "orange",
  },
  {
    name: "FXGT",
    href: "https://fxgt.link/register?utm_campaign=c33525",
    cta: "FXGTを見る",
    tone: "green",
  },
] as const;

const HERO_POINTS = ["比較して選ぶ", "自分に合う環境を確認", "公式情報を確認"] as const;

const TONE_STYLES = {
  orange: {
    card: "border-warning shadow-[0_0_44px_rgba(245,158,11,0.20)]",
    hero: "border-warning bg-[linear-gradient(135deg,rgba(245,158,11,0.22),rgba(245,158,11,0.08)_42%,rgba(11,16,32,0)_100%)]",
    icon: "border-warning bg-[rgba(245,158,11,0.16)] text-warning shadow-[0_0_24px_rgba(245,158,11,0.22)]",
    text: "text-warning",
    divider: "bg-warning",
    button: "border-warning bg-warning text-background hover:bg-amber-400 hover:shadow-[0_0_22px_rgba(245,158,11,0.30)]",
  },
  green: {
    card: "border-success shadow-[0_0_44px_rgba(34,197,94,0.18)]",
    hero: "border-success bg-[linear-gradient(135deg,rgba(34,197,94,0.20),rgba(34,197,94,0.07)_42%,rgba(11,16,32,0)_100%)]",
    icon: "border-success bg-[rgba(34,197,94,0.16)] text-success shadow-[0_0_24px_rgba(34,197,94,0.20)]",
    text: "text-success",
    divider: "bg-success",
    button: "border-success bg-success text-background hover:bg-green-400 hover:shadow-[0_0_22px_rgba(34,197,94,0.28)]",
  },
} as const;

export default function BrokersPage() {
  return (
    <div className="pb-24">
      <Breadcrumb items={[{ name: "FX会社を選ぶ", path: "/brokers" }]} />

      <section className="container-page pt-6">
        <div className="max-w-3xl">
          <p className="eyebrow"><Building2 size={14} strokeWidth={1.8} /> Broker Selection</p>
          <h1 className="font-display text-4xl font-black leading-tight text-text-primary sm:text-5xl">FX会社を選ぶ</h1>
          <p className="mt-6 text-[15px] leading-8 text-text-secondary sm:text-base">
            取引環境やサービス内容はFX会社によって異なります。
            自分の資金、取引方法、利用するプラットフォームに合った会社を比較し、自分自身で選ぶことが大切です。
          </p>
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {HERO_POINTS.map((point) => (
              <div key={point} className="rounded-card border border-border bg-surface px-4 py-3 text-sm font-semibold text-text-primary">
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page mt-20">
        <SectionHeading eyebrow="Brokers" title="比較候補" description="掲載順は優劣を示すものではありません。各社の最新条件は必ず公式情報で確認してください。" />
        <div className="space-y-10">
          {BROKERS.map((broker) => {
            const tone = TONE_STYLES[broker.tone];

            return (
              <article key={broker.name} className={`card overflow-hidden ${tone.card}`}>
                <div className={`border-b p-7 sm:p-9 lg:p-10 ${tone.hero}`}>
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-5">
                      <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-card border ${tone.icon}`}>
                        <Building2 size={30} strokeWidth={1.8} />
                      </span>
                      <div>
                        <p className={`text-xs font-black uppercase tracking-[0.18em] ${tone.text}`}>Broker</p>
                        <h2 className="mt-3 font-display text-3xl font-black leading-tight text-text-primary sm:text-5xl">{broker.name}</h2>
                      </div>
                    </div>
                    <div className={`h-1 w-24 rounded-full ${tone.divider}`} aria-hidden="true" />
                  </div>
                </div>

                <div className="p-7 sm:p-9 lg:p-10">
                  <a href={broker.href} target="_blank" rel="noopener noreferrer sponsored" className={`inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-button border px-6 py-4 text-base font-black transition hover:-translate-y-0.5 ${tone.button}`} aria-label={`${broker.name}の紹介リンクを新しいタブで開く`}>
                    {broker.cta} <ArrowUpRight size={20} strokeWidth={1.8} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="rounded-card border border-warning bg-[rgba(245,158,11,0.12)] p-6 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button border border-warning text-warning">
              <ShieldAlert size={20} strokeWidth={1.8} />
            </span>
            <div>
              <h2 className="text-base font-bold text-text-primary">Risk Notice</h2>
              <p className="mt-3 text-sm leading-8 text-text-secondary">
                FX・CFD等の取引には損失リスクがあります。レバレッジを利用した取引では、価格変動によって損失が大きくなる可能性があります。TUTTOは利益を保証するものではありません。各サービスの最新条件・対象地域・規制・リスク説明・利用規約は各社の公式情報を確認してください。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
