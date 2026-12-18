import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { Callout } from "@/components/Diagram";
import SectionHeading from "@/components/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Indicator",
  description: "TUTTO Indicatorの公開準備ページです。",
  path: "/indicator",
});

const PARAMETERS = [
  {
    title: "ENTRY",
    panelTitle: "ENTRY",
    scale: ["100", "80", "60", "40", "20", "0"],
    value: null,
    state: "EARLY",
    tone: "entry",
    activeSegments: 0,
    subtitle: "中長期エントリーの発生確率",
    description: "TUTTOが中長期の市場構造をもとに、エントリー条件が整う可能性を表示します。",
    note: "表示される確率は、現在の市場状態に対するTUTTO内部評価の目安です。",
  },
  {
    title: "MICRO",
    panelTitle: "MICRO",
    scale: ["100", "80", "60", "40", "20", "0"],
    value: "65",
    state: "CONFIRMING",
    tone: "micro",
    activeSegments: 4,
    subtitle: "短期エントリーの発生確率",
    description: "短期の市場構造を観測し、短期エントリー条件が整う可能性を表示します。",
    note: "ENTRYよりも短い時間軸の変化を確認するための表示です。",
  },
  {
    title: "CNN",
    panelTitle: "CNN F&G",
    scale: ["100", "75", "50", "25", "0"],
    value: "47",
    state: "NEUTRAL",
    tone: "fear",
    activeSegments: 3,
    subtitle: "恐怖指数",
    description: "市場全体のFear / Greed環境を確認するための指標です。",
    note: "現在の市場心理が、恐怖側にあるのか、強気側にあるのかを補助的に確認できます。",
  },
];

const ENTRY_COLORS = [
  {
    color: "DeepSkyBlue",
    title: "Short-Term / MICRO Entry",
    layer: "L1 — M1 / M5",
    description:
      "M1をCanonical SourceとするL1（M1/M5）の短期Entry候補です。M5で表示している場合でも、Entryの色は表示時間足ではなく、元となるLayerに基づいて決まります。",
    swatch: "bg-sky-400",
  },
  {
    color: "Orange",
    title: "Mid-Term Entry",
    layer: "L2 — M15 / M30",
    description:
      "L2（M15/M30）の中期Entryに使用する設計の色です。現在のIndicatorではL2 Mid-Term Entry表示は開発中のため、実装後に同じ考え方で区別されます。",
    swatch: "bg-orange-400",
  },
];

const TP_LINES = [
  {
    label: "TP1",
    title: "最初の目標",
    description: "Entry後に、まず確認する目標ラインです。",
  },
  {
    label: "TP2",
    title: "次の目標",
    description: "相場の動きが続いた場合に確認する、次の目標ラインです。",
  },
  {
    label: "TP3",
    title: "最終目標",
    description: "TUTTO Indicatorで表示する最終の目標ラインです。",
  },
];

const STOP_LOSS_NOTES = [
  "固定された値幅だけで決めるものではありません",
  "Entryごとに損切り位置は異なります",
  "相場の動きに合わせて確認します",
  "一時的な値動きだけでは判断しません",
];

function Mt5IndicatorPanel({ parameter }: { parameter: (typeof PARAMETERS)[number] }) {
  const isFearGreed = parameter.tone === "fear";
  const statusClass = parameter.state === "CONFIRMING" || parameter.state === "NEUTRAL" ? "text-yellow-300" : parameter.state === "EARLY" ? "text-red-300" : "text-slate-200";
  const segmentColors = ["bg-red-700/85", "bg-red-500/80", "bg-orange-400/85", "bg-yellow-300/90", "bg-slate-500/45", "bg-slate-500/35"];
  const segments = Array.from({ length: parameter.scale.length }, (_, segmentIndex) => segmentIndex);

  return (
    <div className="flex justify-center md:justify-start">
      <div className="relative h-[178px] w-[96px] border border-slate-200/80 bg-[#05070b] p-[5px] font-mono text-[10px] leading-none text-slate-100">
        <p className="absolute left-[5px] top-[5px] text-[10px] uppercase tracking-normal text-slate-100">{parameter.panelTitle}</p>
        <div className="absolute left-[6px] top-[26px] flex h-[104px] flex-col justify-between text-[9px] text-slate-100">
          {parameter.scale.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
        <div className="absolute left-[34px] top-[24px] flex h-[108px] w-[16px] flex-col-reverse gap-[3px]">
          {segments.map((segmentIndex) => {
            const active = segmentIndex < parameter.activeSegments;
            return (
              <span
                key={segmentIndex}
                className={`block h-[15px] border border-slate-300/80 ${active ? segmentColors[segmentIndex] : "bg-[#20252b]"}`}
              />
            );
          })}
        </div>
        {parameter.value ? (
          <span className="absolute left-[55px] top-[83px] text-[10px] text-yellow-300">{parameter.value}</span>
        ) : (
          <span className="absolute left-[54px] top-[123px] h-px w-[18px] bg-slate-300/80" />
        )}
        {parameter.tone === "entry" ? (
          <span className="absolute left-[56px] top-[117px] flex items-center gap-[2px] text-[10px] text-red-400">
            <span className="h-[5px] w-[5px] rounded-full border border-red-400" />
            <span className="h-px w-[8px] bg-red-400" />
          </span>
        ) : null}
        {isFearGreed ? (
          <div className="absolute bottom-[24px] left-[6px] grid w-[60px] grid-cols-3 overflow-hidden border border-slate-600/70">
            <span className="h-[5px] bg-red-600/80" />
            <span className="h-[5px] bg-yellow-300/80" />
            <span className="h-[5px] bg-slate-500/45" />
          </div>
        ) : null}
        <p className={`absolute bottom-[7px] left-[5px] text-[10px] uppercase ${statusClass}`}>{parameter.state}</p>
      </div>
    </div>
  );
}

export default function IndicatorPage() {
  return (
    <div className="pb-24">
      <Breadcrumb items={[{ name: "Indicator", path: "/indicator" }]} />
      <section className="container-page pt-6">
        <SectionHeading
          eyebrow="Coming Soon"
          title="TUTTO Indicator"
          description="TUTTO Indicatorは、TUTTO FrameworkをMT5上で可視化するために開発中です。"
        />
        <Callout tone="primary" title="公開準備中">
          まだ購入ボタンや配布導線は追加しません。検証、ドキュメント、公開準備が整った段階で案内します。
        </Callout>
        <div className="mt-6">
          <Link href="/indicator/install" className="btn-ghost">
            MT5へのインストール方法
          </Link>
        </div>
      </section>

      <section className="container-page mt-16">
        <SectionHeading
          eyebrow="Parameters"
          title="使い方 / Parameters"
          description="TUTTO Indicatorで表示される主要な確認項目を、公開可能な範囲で整理します。"
        />
        <p className="mt-2 text-sm leading-7 text-text-secondary">以下はMT5上での表示例です。</p>
        <div className="mt-6 grid grid-cols-1 gap-5">
          {PARAMETERS.map((parameter) => (
            <div key={parameter.title} className="card grid gap-6 p-6 md:grid-cols-[120px_1fr] md:items-start">
              <Mt5IndicatorPanel parameter={parameter} />
              <div>
                <p className="font-display text-xs font-black uppercase tracking-[0.16em] text-primary">{parameter.title}</p>
                <h3 className="mt-3 text-lg font-bold text-text-primary">{parameter.subtitle}</h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">{parameter.description}</p>
                <p className="mt-4 border-t border-border pt-4 text-sm leading-7 text-text-secondary">{parameter.note}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-7 text-text-secondary">
          ENTRY / MICROの確率表示は、将来の値動きや利益を保証するものではありません。TUTTO Indicatorによる市場構造の観測結果を確認するための補助表示です。
        </p>
      </section>

      <section className="container-page mt-16">
        <SectionHeading
          eyebrow="Usage"
          title="Entryラインの色について"
          description="TUTTOでは、EntryがどのMarket Layerから生まれたかを色で区別します。Entryは売買指示ではなく、市場構造の観測とEntry候補の可視化を補助する表示です。"
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ENTRY_COLORS.map((entryColor) => (
            <div key={entryColor.color} className="card p-6">
              <div className="flex items-start gap-4">
                <span className={`mt-1 h-4 w-4 shrink-0 rounded-full border border-white/40 ${entryColor.swatch}`} aria-hidden="true" />
                <div>
                  <p className="font-display text-xs font-black uppercase tracking-[0.16em] text-primary">{entryColor.color}</p>
                  <h3 className="mt-3 text-lg font-bold text-text-primary">{entryColor.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-text-primary">{entryColor.layer}</p>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">{entryColor.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-16">
        <SectionHeading
          eyebrow="Usage"
          title="TPラインの役目"
          description="TPラインは、Entry後に価格が進んだときの目標位置を確認するためのラインです。相場の動きに合わせて、どこまで価格が進んでいるのかを段階的に確認できます。"
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TP_LINES.map((tpLine) => (
            <div key={tpLine.label} className="card p-6">
              <p className="font-display text-xs font-black uppercase tracking-[0.16em] text-primary">{tpLine.label}</p>
              <h3 className="mt-3 text-lg font-bold text-text-primary">{tpLine.title}</h3>
              <p className="mt-3 text-sm leading-7 text-text-secondary">{tpLine.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-7 text-text-secondary">TPラインは、価格の到達や利益を保証するものではありません。</p>
      </section>

      <section className="container-page mt-16">
        <SectionHeading
          eyebrow="Usage"
          title="損切りラインについて"
          description="損切りラインは、Entryの根拠となっていた相場の動きが崩れたときの目安となるラインです。単純に価格が少し逆方向へ動いただけで、すぐに損切りと判断するものではありません。"
        />
        <div className="card p-6">
          <p className="font-display text-xs font-black uppercase tracking-[0.16em] text-primary">STOP LOSS</p>
          <h3 className="mt-3 text-lg font-bold text-text-primary">Entryの前提が崩れたときの目安</h3>
          <p className="mt-3 text-sm leading-7 text-text-secondary">
            TUTTO Indicatorでは、Entryの根拠となっていた相場の動きが維持されているかを確認します。
          </p>
          <p className="mt-3 text-sm leading-7 text-text-secondary">
            一時的にラインを越えただけではなく、相場の動きが明確に崩れたと判断された場合に、損切りの目安として確認します。
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-3 border-t border-border pt-5 md:grid-cols-2">
            {STOP_LOSS_NOTES.map((note) => (
              <li key={note} className="text-sm leading-7 text-text-secondary">
                ・{note}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 text-sm leading-7 text-text-secondary">
          損切りラインは損失を防ぐことを保証するものではありません。実際の取引判断やリスク管理は利用者自身で行う必要があります。
        </p>
      </section>

      <section className="container-page mt-16" aria-labelledby="indicator-human-heading">
        <p className="eyebrow">TUTTO + HUMAN</p>
        <h2 id="indicator-human-heading" className="text-3xl font-bold leading-tight text-text-primary sm:text-4xl">
          なぜEAではなく、Indicatorなのか
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-sm leading-7 text-text-secondary">
          <p>
            TUTTOは、すべてを自動で判断して取引するEAとしてではなく、
            人間が市場を確認し、自分でも検証したうえで判断できるIndicatorとして開発しています。
          </p>
          <p>
            TUTTOが市場構造を観測し、ENTRY・MICRO・Geometryなどの情報を表示する。
          </p>
          <p>
            そして最後に、それを採用するかどうかを決めるのは人間です。
          </p>
          <p>自分の考えとTUTTOの観測結果が合っているかを確認する。</p>
          <p>
            納得できたときに、ロットや資金管理、リスクを自分で考えてから行動する。
          </p>
          <p className="font-semibold text-yellow-300">
            昨今、巷でも、証券会社やGMOなどでも証券口座リスクが高まっています。
            汎用AIエージェント・サービスに、証券口座のログイン情報や取引権限を直接登録して
            自動EA（自動売買）を動かすのは、非常にリスクが高いです。
          </p>
          <p className="font-bold text-yellow-300">
            なのでTUTTOはEAを取り入れません。
          </p>
        </div>
        <div className="mt-8 max-w-3xl border-t border-border pt-6">
          <h3 className="text-xl font-bold text-text-primary">TUTTO <span className="text-primary">+</span> Human</h3>
          <div className="mt-4 space-y-4 text-sm leading-7 text-text-secondary">
            <p>
              TUTTOの表示だけに判断を任せるのではなく、
              市場構造の観測結果と、人間の経験・検証・資金管理を組み合わせる。
            </p>
            <p>
              これをTUTTOでは<strong className="font-semibold text-text-primary">「人間プラスの法則」</strong>と考えています。
            </p>
            <p>TUTTOは取引を自動化するためのものではありません。</p>
            <p>
              人間がより深く市場を観測し、自分自身で判断するための補助ツールです。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
