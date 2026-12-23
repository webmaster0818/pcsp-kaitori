import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOSの買取｜価格一覧575件のシリーズ別・販路別の内訳と、型番で見分ける購入先【2026年12月4日確認】";
const DESC =
  "AQUOS（シャープ）のスマホの買取について、ゲオの価格一覧575件をシリーズ別・販路別に集計し、型番の形で購入先を見分ける方法を整理しました。シャープ公式のSIMフリー端末の修理サービス終了時期と問い合わせ先も確認しています（2026年12月4日確認）。";
const PATH = "/android/aquos/";
const CHECKED = "2026年12月4日";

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
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  geo: { label: "ゲオ「AQUOS」の買取価格の検索結果", url: "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS" },
  sup: { label: "シャープ「サポート｜AQUOS」", url: "https://k-tai.sharp.co.jp/support/" },
  end: { label: "シャープ「一部SIMフリー端末の修理サービス終了のお知らせ」", url: "https://k-tai.sharp.co.jp/support/info/info040.html" },
};

const rows0: string[][] = [
  ["AQUOS sense", "323件", "sense11〜sense2、plus・lite・basicなど"],
  ["AQUOS wish", "99件", "wish6〜wish"],
  ["AQUOS R", "87件", "R11〜R2、R9 pro・R8 pro・R2 compactなど"],
  ["AQUOS ケータイ", "29件", "AQUOS ケータイの各機種"],
  ["AQUOS zero", "19件", "zero6・zero5G basic・zero2など"],
  ["その他（CRYSTAL・SH-M01などの旧機種・タブレットほか）", "18件", ""],
];

const rows1: string[][] = [
  ["その他（SIMフリーなど）", "220件", "SH-M37のような「SH-M」＋数字（192件）"],
  ["SoftBank/Y! mobile", "121件", "A502SHのような「A」＋3桁＋「SH」（66件）、それより前の機種は3桁＋「SH」（47件）"],
  ["docomo", "97件", "SH-53Gのような「SH-」＋2桁＋英字"],
  ["楽天モバイル", "74件", "「SH-M」＋数字（52件）、「SH-RM」＋数字（20件）"],
  ["au/UQ mobile", "63件", "SHG14のような「SHG」＋数字（44件）、それより前の機種は「SHV」＋数字（17件）"],
];

const rows2: string[][] = [
  ["SH-M16", "2026年9月30日"],
  ["SH-M17（AQUOS sense5G）", "2026年9月30日"],
  ["SH-M22（AQUOS R6）", "2026年9月30日"],
  ["SH-M09（AQUOS R2 compact）", "2025年6月30日"],
  ["SH-M05（AQUOS sense lite）・SH-M07（AQUOS sense plus）・SH-M08（AQUOS sense2）", "2025年3月31日"],
];

const cards3: { t: string; d: string; href?: string }[] = [
  {
    t: "本体の型番で、購入した販路を確かめる",
    d: "ゲオの一覧では、同じ機種でも販路ごとに行が分かれています。設定アプリの端末情報や箱の型番を、上の表の形と照らし合わせてください。",
    href: "/android/youryou-kakunin/",
  },
  {
    t: "SIMフリー版は、修理サービスの終了時期も確かめる",
    d: "画面割れなどを修理してから売るか、そのまま売るかを決める前に、シャープの修理サービス終了時期を確認します。キャリア版の修理は、契約している通信事業者が窓口です。",
    href: "/situation/kowareta/",
  },
  {
    t: "おサイフケータイの残高・サービスを移す",
    d: "交通系ICや電子マネーは、初期化の前に機種変更の手続きを済ませます。",
    href: "/guide/osaifu-keitai/",
  },
  {
    t: "Googleアカウントを削除してから初期化する",
    d: "アカウントを残したまま初期化すると、端末保護機能により次の利用者が使えない状態になることがあります。",
    href: "/guide/google-account-android/",
  },
];

const faqs = [
  {
    q: "当サイトにAQUOSの買取価格は掲載されていますか？",
    a: "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。AQUOS sense4とsense6・sense6sの買取価格は、「AQUOS sense4」と「AQUOS sense6」のページに、AQUOS R9 pro・sense9・wish2の新品の買取価格は、「大黒屋の買取価格表」に掲載しています。本ページでは、シリーズと販路による行の分かれ方を整理しています。",
  },
  {
    q: "AQUOSの型番から、どこで買った端末かわかりますか？",
    a: "ゲオの一覧では、docomoの行は「SH-」＋2桁＋英字、au/UQ mobileの行は「SHG」、SoftBank/Y! mobileの行は「A」＋3桁＋「SH」、SIMフリーの行は「SH-M」で始まる型番が中心でした（2026年12月4日確認）。楽天モバイルの行にも「SH-M」「SH-RM」の型番があるため、SH-Mの端末は購入先もあわせて確認してください。",
  },
  {
    q: "キャリアで買ったAQUOSの修理はどこに問い合わせますか？",
    a: "シャープのサポートページでは、docomo・SoftBank・au・Y!mobile・UQ mobile・J:COM向けの端末は通信事業者の商品として販売されており、仕様・販売・保守は契約している通信事業者に問い合わせるよう案内されています。SIMフリー端末の修理や電池交換はシャープが窓口です。",
  },
  {
    q: "中古の金額は、未使用と比べてどのくらい下がりますか？",
    a: "ゲオの575件のうち476件で、中古の下限は上限の80%でした。金額そのものは機種と販路で異なります（2026年12月4日確認）。",
  },
];

const related = [
  { href: "/android/aquos-r7/", label: "AQUOS R7の買取", desc: "ドコモ版SH-52Cの修理受付の期限とR6・R8との違い" },
  { href: "/android/aquos-r3/", label: "AQUOS R3の買取", desc: "ドコモ版SH-04Lの仕様とR5Gとの違い" },
  { href: "/android/aquos-r5g/", label: "AQUOS R5Gの買取", desc: "ドコモ版SH-51Aの付属品とR6との違い" },
  { href: "/android/aquos-r2/", label: "AQUOS R2の買取", desc: "ドコモ版SH-03Kの3色とR3との見分け方" },
  { href: "/android/aquos-r10/", label: "AQUOS R10の買取", desc: "ドコモ版SH-51Fと外寸が同じR9との見分け方" },
  { href: "/android/aquos-wish5/", label: "AQUOS wish5の買取", desc: "ドコモ版SH-52Fの仕様とwish4との違い" },
  { href: "/android/aquos-zero2/", label: "AQUOS zero2の買取", desc: "SH-01M・SHV47・906SHの価格の行と修理受付の終了" },
  { href: "/android/aquos-r9/", label: "AQUOS R9の買取", desc: "3つの型番6件が同額の価格の行とR9 proとの違い" },
  { href: "/android/aquos-wish4/", label: "AQUOS wish4の買取", desc: "5つの型番の価格の行と修理受付の期限" },
  { href: "/android/arrows/", label: "arrowsの買取", desc: "価格一覧139件のシリーズ別内訳と販路で分かれる行" },
  { href: "/android/aquos-sense9/", label: "AQUOS sense9の買取", desc: "4つの型番と修理受付" },
  { href: "/android/aquos-sense8/", label: "AQUOS sense8の買取", desc: "SH-M26・SH-54D・SHG11の価格の行" },
  { href: "/android/aquos-sense7/", label: "AQUOS sense7の買取", desc: "SH-M24・SH-53C・SHG10とsense7 plusの見分け方" },
  { href: "/android/aquos-sense7-plus/", label: "AQUOS sense7 plusの買取", desc: "ソフトバンク版A208SHの価格の行と修理受付の終了予定" },
  { href: "/android/aquos-zero6/", label: "AQUOS zero6の買取", desc: "SHG04・A102SH・SH-RM18の価格の行と最後のアップデート" },
  { href: "/android/aquos-sense4/", label: "AQUOS sense4の買取価格", desc: "型番で分かれる3社の金額と修理受付の状況" },
  { href: "/android/aquos-sense5g/", label: "AQUOS sense5Gの買取", desc: "ドコモ版SH-53Aの修理受付の終了とAndroid 13への更新" },
  { href: "/android/aquos-sense3/", label: "AQUOS sense3の買取", desc: "ドコモ版SH-02Mの仕様とAndroid 11への対応" },
  { href: "/android/aquos-sense2/", label: "AQUOS sense2の買取", desc: "ドコモ版SH-01Lの仕様と4色・Android 10対応" },
  { href: "/android/aquos-sense6/", label: "AQUOS sense6の買取", desc: "sense6sとの見分け方" },
  { href: "/android/aquos-r8/", label: "AQUOS R8・R8 proの買取", desc: "型番5つの価格の行" },
  { href: "/android/aquos-r6/", label: "AQUOS R6の買取", desc: "SH-51B・A101SH・SH-M22の修理受付の終了日" },
  { href: "/android/aquos-wish2/", label: "AQUOS wish2の買取", desc: "SH-51C・SHG08・A204SHの価格一覧" },
  { href: "/guide/docomo-sumaho/", label: "ドコモのスマホの買取", desc: "SIMロック・ネットワーク利用制限の確認" },
  { href: "/android/", label: "Androidスマホの買取", desc: "メーカーごとの準備と宅配買取サービスの条件" },
];

export default function AquosPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "AQUOSの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOSの買取｜シリーズ別・販路別の件数と、型番で見分ける購入先
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          AQUOSは、ドコモ・au・ソフトバンク・ワイモバイル・楽天モバイルとSIMフリーで販売され、買取店の一覧では販路ごとに行が分かれています。本ページでは、ゲオとシャープの公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果575件を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          AQUOS sense4とsense6・sense6sの買取価格は、
          <Link href="/android/aquos-sense4/" className="text-vermilion underline underline-offset-4">AQUOS sense4</Link>
          と
          <Link href="/android/aquos-sense6/" className="text-vermilion underline underline-offset-4">AQUOS sense6</Link>
          のページに、AQUOS R9 pro・sense9・wish2の新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの575件のうち、AQUOS senseシリーズが323件でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「AQUOS」を検索した結果（575件）を、機種名からシリーズ別に当サイトで集計したものです。1件は機種・販路・容量・色の組み合わせです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>シリーズ</th><th>件数</th><th>掲載されていた主な機種</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">販路ごとに、型番の形が分かれていました</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            同じ575件を、ゲオのキャリアの区分ごとに集計し、機種名に含まれる型番の形を当サイトで分類したものです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>販路の区分</th><th>件数</th><th>多かった型番の形</th></tr>
              </thead>
              <tbody>
                {rows1.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            「SH-M」の型番は、SIMフリーの行のほか、楽天モバイルとSoftBank/Y! mobileの行にもありました。型番だけで決まらない場合は、購入した店舗や契約先もあわせて確認してください。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">SIMフリー版の一部は、シャープの修理サービスが終了しています</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>型番</th><th>修理サービス終了時期</th></tr>
              </thead>
              <tbody>
                {rows2.map((r) => (
                  <tr key={r[0]}>
                    <th>{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            シャープのお知らせ（2026年8月31日更新）から、2025年以降に終了した型番を抜き出しました。機種名は、シャープのサポートページの機種一覧で型番と照らし合わせたものです。シャープは、今後機種によって修理期間が変更となる可能性があるとしています。キャリア版の保守は、契約している通信事業者が窓口です。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.end.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.end.label}</a>／<a href={SRC.sup.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.sup.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">AQUOSを売る前の手順</h2>
          <div className="mt-4 space-y-4">
            {cards3.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>{c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">AQUOSの買取についてよくある質問</h2>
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
