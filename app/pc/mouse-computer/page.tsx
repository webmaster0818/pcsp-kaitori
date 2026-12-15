import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "マウスコンピューターの買取・下取り｜公式の下取りサービスの条件と、家庭系パソコンの回収【2026年12月5日確認】";
const DESC =
  "マウスコンピューターのパソコンを手放す方法として、同社の公式下取りサービス（新しいパソコンの購入が条件・メーカー不問・送料は同社負担）の条件と送り方、家庭系パソコンの回収、パソコン工房の宅配買取の対象を整理しました（2026年12月5日確認）。";
const PATH = "/pc/mouse-computer/";
const CHECKED = "2026年12月5日";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  trade: { label: "マウスコンピューター「パソコン下取りサービス」", url: "https://www.mouse-jp.co.jp/store/campaign/tradein_cp.aspx" },
  rec: { label: "マウスコンピューター「パソコンリサイクル」", url: "https://www.mouse-jp.co.jp/store/company/sustainable/recycle.aspx" },
  pck: { label: "パソコン工房「宅配買取」", url: "https://www.pc-koubou.jp/kaitori/re/" },
};

const rowsCompare: string[][] = [
  ["マウスコンピューターの下取りサービス", "同社で新しいパソコンを買う人", "メーカー・使用年数・状態・起動の有無を問わない（外観の破損が激しいもの・重要パーツがないものを除く）", "購入代金から値引き"],
  ["パソコン工房の宅配買取", "パソコンを売る人", "Windowsパソコン（10以降のOS搭載機種）。メーカーの例はSONY・富士通・NEC・東芝・Panasonic・HP・lenovo・ASUS・Acer等", "査定後に口座へ入金"],
  ["マウスコンピューターの家庭系パソコンの回収", "売らずに処分する人", "マウスコンピューター（MCJ）製パソコン本体と、同時に送る付属のキーボード・マウスなど", "回収・再資源化"],
];

const steps: { t: string; d: string }[] = [
  {
    t: "見積画面で「下取りサービスに申し込む」を選ぶ",
    d: "合計金額から自動的にサービス価格が適用されます。見積画面で下取りサービスを選択できない機種（即納モデル・その他一部機種）は対象外です。",
  },
  {
    t: "新しいパソコンに同梱の書類に記入する",
    d: "到着したパソコンに「下取りサービス案内用紙」と「返送用宅配伝票」が同梱されています。案内用紙の中の「PCチェックシート」と宅配便伝票に記入します。",
  },
  {
    t: "古いパソコンを梱包し、集荷を依頼する",
    d: "古いパソコンと付属品、PCチェックシートを段ボールに入れて梱包します。箱と緩衝材はお客さまが用意し、メーカー純正の箱でなくても構いません。送料は同社の負担です。",
  },
  {
    t: "新しいパソコンの到着後、10日以内に送る",
    d: "新しいパソコンの配送時に古いパソコンを引き渡すことはできません。ダイレクトショップや本社・営業所への持ち込みも受け付けていません。",
  },
];

const faqs = [
  {
    q: "当サイトにマウスコンピューターの買取価格は掲載されていますか？",
    a: "買取店の価格や下取りの値引き額は掲載しておりません。状態や時期で変わるためです。本ページでは、各窓口の条件を整理しています。",
  },
  {
    q: "マウスコンピューターの下取りに、他社のパソコンを出せますか？",
    a: "使用年数・メーカー・起動状態を問わず下取りすると案内されています。ただし、外観の破損が激しいものや、マザーボード・CPU・メモリ・筐体・液晶（ノート・一体型の場合）がないものは下取りできません（2026年12月5日確認）。",
  },
  {
    q: "下取りに出すパソコンのデータは消去してもらえますか？",
    a: "ストレージ内のデータは、お客さまがバックアップ・消去するよう案内されています。同社は下取り後に消去処理を行いますが、完全な消去は保証しておらず、消去証明書・処理証明書は発行していません。HDDやSSDを取り外して送ることはできます（2026年12月5日確認）。",
  },
  {
    q: "何台まで下取りに出せますか？",
    a: "新規購入1台につき1台（またはデスクトップPCとモニターの1セット）までです。モニター単体、プリンターなどの周辺機器、液晶テレビは下取りの対象外です（2026年12月5日確認）。",
  },
  {
    q: "量販店で新しいパソコンを買う場合も下取りを使えますか？",
    a: "下取りサービスは、新しいパソコンをマウスコンピューターのWebサイト・電話通販・ダイレクトショップで注文した場合が対象で、量販店・販売店での購入は対象外です。下取りに出す古いパソコンは、メーカーを問わないと案内されています（2026年12月5日確認）。",
  },
];

const related = [
  { href: "/pc/", label: "Windows PC・ノートPCの買取", desc: "データ消去の責任と売却前の判断" },
  { href: "/pc/vaio/", label: "VAIOの買取", desc: "ソニー製とVAIO株式会社製の見分け方と回収窓口" },
  { href: "/pc/gaming/", label: "ゲーミングPCの買取", desc: "グラフィックボードで分かれる査定と周辺機器の条件" },
  { href: "/pc/jisaku/", label: "自作PCの買取", desc: "3社の受付条件とOSのライセンスの扱い" },
  { href: "/guide/pc-storage-shokyo/", label: "PCのストレージ消去", desc: "売却前のデータ消去の方法" },
  { href: "/kaitori/pc-koubou/", label: "パソコン工房買取", desc: "対象・送料・入金の条件" },
];

function Cards({ items, numbered }: { items: { t: string; d: string; href?: string }[]; numbered?: boolean }) {
  return (
    <div className="mt-4 space-y-4">
      {items.map((c, i) => (
        <div key={i} className="border border-chalk-line bg-chalk-card p-5">
          <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
            {numbered ? <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span> : null}
            {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
          </h3>
          <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
        </div>
      ))}
    </div>
  );
}

function Src({ keys }: { keys: (keyof typeof SRC)[] }) {
  return (
    <p className="mt-3 text-xs leading-loose text-steel-500">
      出典：
      {keys.map((k, i) => (
        <span key={k}>
          {i > 0 ? "／" : null}
          <a href={SRC[k].url} className="underline" rel="nofollow noopener" target="_blank">{SRC[k].label}</a>
        </span>
      ))}
      （{CHECKED}確認）
    </p>
  );
}

export default function MouseComputerPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "マウスコンピューターの買取・下取り", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MOUSE COMPUTER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          マウスコンピューターの買取・下取り｜公式の下取りサービスの条件と、家庭系パソコンの回収
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          マウスコンピューターのパソコンを手放す方法は、同社で買い替える場合の下取り、買取店への売却、売らない場合の回収の3つに分かれます。本ページでは、マウスコンピューターとパソコン工房の公式ページを{CHECKED}に開いて確認した内容を整理しています。マウスコンピューターの買取店の金額と下取りの値引き額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">手放し方は、買い替え・売却・処分の3つで窓口が異なります</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>窓口</th><th>使える人</th><th>対象</th><th>受け取るもの</th></tr>
              </thead>
              <tbody>
                {rowsCompare.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            パソコン工房の一覧にマウスコンピューターの名称はありませんが、末尾は「Acer等」となっています。対象かどうかは、申し込み前にパソコン工房へご確認ください。
          </p>
          <Src keys={["trade", "pck", "rec"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">マウスコンピューターの下取りサービスの流れ</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            下取りサービスは、お客さまから預かったパソコンを同社が別途定める金額で買い取り、購入する商品から同額を値引きするものです。下取り品は預かり後に処分され、どのような場合も返却されません。
          </p>
          <Cards items={steps} numbered />
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            1梱包は縦・横・高さの合計160cm以下かつ25kg以下が上限です。デスクトップパソコンとモニターを同時に送る場合は、同梱の伝票に加えて着払伝票がもう1枚必要です。CPU・マザーボード・メモリ・筐体がそろい、著しい破損がなければ自作PCも下取りできると案内されています。
          </p>
          <Src keys={["trade"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">売らない場合は、家庭系パソコンの回収を申し込めます</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            マウスコンピューターは、資源有効利用促進法にもとづき、家庭で不要になったパソコンを回収しています。対象はマウスコンピューター（MCJ）製のパソコン本体と、本体と同時に送る付属のキーボード・マウスです。国内メーカー製のディスプレイは同社では申し込めず、一度送ったパソコンは返却されません。
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            データは回収前にお客さまの責任で保存・消去するよう案内されています。回収後にデータ消去を行い証明書を発行するサービス（オプション）も用意されています。事業で使ったパソコンは、リサイクルマークの有無にかかわらず有償での回収です。
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            なお、下取りサービスはリサイクルマークの有無にかかわらず利用でき、同社は「資源有効利用促進法（PCリサイクル）」による回収ではないと説明しています。
          </p>
          <Src keys={["rec", "trade"]} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">マウスコンピューターの買取・下取りについてよくある質問</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex gap-2 font-display text-base text-steel-900">
                  <span aria-hidden="true" className="text-vermilion">Q.</span>
                  {f.q}
                </h3>
                <p className="mt-3 text-sm leading-loose text-steel-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">関連ページ</h2>
          <ul className="grid gap-3 text-sm md:grid-cols-2">
            {related.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                  <span className="font-display text-steel-900">{g.label}</span>
                  <span className="mt-1 block text-xs text-steel-500">{g.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
