import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { getCompany } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR, jaDate } from "@/lib/site";

const TITLE = "Chromebook（クロームブック）買取｜対象の3社と、売る前の初期化・自動更新の期限の調べ方【2026年12月確認】";
const DESC =
  "Chromebook（クロームブック）は、ハードオフ宅配買取・イオシス・ラクウルの3社が公式サイトで買取対象としています。各社の送料・入金・対象外の条件、売る前の初期化（Powerwash）の手順、自動更新の期限の調べ方、学校や職場の端末の扱いを整理しました。";
const PATH = "/pc/chromebook/";
const CHECKED = "2026年12月12日";
const CHECKED_UPDATE = "2026年12月23日";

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
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  hardoff: { label: "ハードオフ宅配買取 公式", url: "https://takuhai-kaitori.hardoff.co.jp/" },
  iosys: { label: "イオシス ノートPC買取一覧", url: "https://k-tai-iosys.com/pricelist/notepc/" },
  rakuuru: { label: "ラクウル 買取に出す前に", url: "https://raku-uru.sofmap.com/contents/index.aspx?cid=W_GUIDE_POINTS" },
  dospara: { label: "ドスパラ 買取保証・対象外商品", url: "https://www.dospara.co.jp/support/spr_kaitori-guarantee.html" },
  reset: { label: "Chromebook ヘルプ「Chromebook を初期状態にリセットする」", url: "https://support.google.com/chromebook/answer/183084?hl=ja" },
  schedule: { label: "Chromebook ヘルプ「Chromebook の更新スケジュールを確認する」", url: "https://support.google.com/chromebook/answer/9367166?hl=ja" },
  aue: { label: "Google「自動更新ポリシー」", url: "https://support.google.com/chrome/a/answer/6220366?hl=ja" },
} as const;

const rowsShops: { name: string; href: string; ok: string; text: string; src: keyof typeof SRC }[] = [
  {
    name: "ハードオフ宅配買取",
    href: "/kaitori/hardoff/",
    ok: "買取対象",
    text: "宅配買取ページの「タブレット・スマホ」欄の「以下のカテゴリーも買取できます」に Chromebook を掲載",
    src: "hardoff",
  },
  {
    name: "イオシス買取",
    href: "/kaitori/iosys-kaitori/",
    ok: "買取対象",
    text: "ノートPCの買取一覧に「Chromebookも高価買取中です！」と記載",
    src: "iosys",
  },
  {
    name: "ラクウル（ソフマップ）",
    href: "/kaitori/rakuuru-sofmap/",
    ok: "買取対象",
    text: "買取カテゴリに Chromebook と Chromebox を掲載。買取検索では ASUS・Acer・Lenovo などの Chromebook 28件が表示され、金額は公開されていない",
    src: "rakuuru",
  },
  {
    name: "ドスパラ中古買取",
    href: "/kaitori/dospara-kaitori/",
    ok: "買取対象外",
    text: "「スマートフォン・タブレット・スマートウォッチ 買取対象外商品」に Chromebook（クロームブック）を掲載",
    src: "dospara",
  },
];

const condShops = ["hardoff", "iosys-kaitori", "rakuuru-sofmap"].map((s) => getCompany(s));
const condDates = condShops.map((c) => `${c.name}は${jaDate(c.confirmed_date)}`).join("、");

const rowsCond: string[][] = [
  ["売り方", "宅配（スマホ・タブレットの区分は店頭でも受付）", "店頭・宅配", "宅配"],
  ["送料", "無料（佐川急便が自宅へ集荷）", "ヤマト運輸の集荷は無料", "無料"],
  ["箱", "自分で用意（140サイズまで・1回5箱まで）", "パソコン用の段ボールを集荷時に持参", "無料の梱包箱を指定できる"],
  ["金額に納得できないとき", "申し込みで「確認後に承諾」を選び、期日内に返却を希望すれば、返送料はハードオフの負担", "一部の例外を除き、返送料はイオシスの負担", "返送料はラクウルの負担"],
  ["入金", "売買契約の成立後、2〜4営業日", "宅配は査定結果への回答後、最短15分で振込。店舗は基本的にその場で支払い", "ウォレットに入金後、銀行振込（1件250円）か店舗での現金受取などを選ぶ"],
  ["受け付けない状態", "割れ・破損、動作不良、アカウントの解除と初期化をしていないもの", "充電や起動ができない、画面が表示されない、本体の機能で初期化できない、Googleアカウント等のロックが残っているもの", "壊れているもの"],
];

const steps: { t: string; d: string }[] = [
  { t: "ファイルを保存する", d: "ダウンロードフォルダ内を含む本体のファイルは消去されるため、Google ドライブか外付けドライブに保存します。" },
  { t: "ログアウトして、Ctrl＋Alt＋Shift＋R キーを長押しする", d: "Chromebook からログアウトした画面で長押しし、「再起動」を選びます。" },
  { t: "「Powerwash」「続行」の順に選ぶ", d: "表示されたボックスで選ぶと、本体が初期状態に戻ります。" },
  { t: "自分のアカウントでログインせずに引き渡す", d: "初期化のあと最初にログインしたアカウントが所有者になるため、ご自身の Google アカウントではログインしません。" },
];

const updateSteps = [
  "画面右下の時刻を選び、「設定」を開きます。",
  "左下の「ChromeOS について」を選びます。",
  "「詳細」を選びます。",
  "「更新スケジュール」で、最後に更新が届く日付を確認します。",
];

const rowsAue: string[][] = [
  ["Lenovo Chromebook Duet", "2030年6月"],
  ["Lenovo IdeaPad Duet 5 Chromebook", "2031年6月"],
  ["ASUS Chromebook CX1（CX1101CMA）", "2029年6月"],
  ["ASUS Chromebook CX1（CX1500CKA）", "2031年6月"],
  ["ASUS Chromebook CM14（CM1402C）", "2033年6月"],
  ["Acer Chromebook 314（CB314-1H）", "2029年6月"],
  ["Acer Chromebook 314（CB314-4H）", "2033年6月"],
  ["HP Chromebook x360 14c-ca0", "2030年6月"],
  ["NEC Chromebook Y2", "2029年6月"],
  ["富士通 FMV Chromebook 14F", "2031年6月"],
  ["Google Pixelbook Go", "2029年6月"],
];

const faqs = [
  {
    q: "クロームブックはどこで売れますか？",
    a: `ハードオフ宅配買取、イオシス、ラクウル（ソフマップ）の3社が、公式サイトで Chromebook を買取対象として案内しています。ドスパラは買取対象外です（${CHECKED}確認）。`,
  },
  {
    q: "学校や職場で使っていた Chromebook は売れますか？",
    a: `職場や学校で使用している Chromebook は、利用者側で初期化できません。初期化には管理者への連絡が必要です（Google の Chromebook ヘルプ、${CHECKED}確認）。初期化できない端末は、イオシスとハードオフ宅配買取では買取の対象外です。`,
  },
  {
    q: "Chromebook の自動更新の期限はどこで確認できますか？",
    a: `「設定」の「ChromeOS について」から「詳細」を開き、「更新スケジュール」で最後に更新が届く日付を確認できます。電源が入らない場合は、Google の「自動更新ポリシー」のページで機種名と型番から探せます（${CHECKED_UPDATE}確認）。`,
  },
  {
    q: "起動しない Chromebook は買い取ってもらえますか？",
    a: "本ページの3社では受け付けていません。イオシスは充電または起動ができないもの、ハードオフ宅配買取は動作不良品、ラクウルは壊れているものを対象外としています。",
  },
];

const related = [
  { href: "/pc/", label: "パソコンの売り方", desc: "店頭・宅配・出張・下取りの比較と、売却前の確認点" },
  { href: "/kaitori/hardoff/", label: "ハードオフ宅配買取の一次確認情報", desc: "年末年始の営業と振込、送料・返送料・入金" },
  { href: "/kaitori/iosys-kaitori/", label: "イオシス買取の一次確認情報", desc: "送料・返送料・入金・データ消去" },
  { href: "/kaitori/rakuuru-sofmap/", label: "ラクウル（ソフマップ）の一次確認情報", desc: "送料・返送料・入金・データ消去" },
  { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "故障品の受付条件と処分先" },
  { href: "/guide/pc-shobun/", label: "パソコンの処分方法", desc: "メーカーの回収と小型家電回収の窓口" },
  { href: "/guide/takuhai-nagare/", label: "宅配買取の流れと梱包方法", desc: "申し込みから入金までの手順" },
  { href: "/tablet/", label: "タブレットの買取", desc: "iPad・Androidタブレットの確認事項" },
];

function Src({ keys, checked }: { keys: (keyof typeof SRC)[]; checked: string }) {
  return (
    <p className="mt-3 text-xs leading-loose text-steel-500">
      出典：
      {keys.map((k, i) => (
        <span key={k}>
          {i > 0 ? "／" : null}
          <a href={SRC[k].url} className="underline" rel="nofollow noopener" target="_blank">{SRC[k].label}</a>
        </span>
      ))}
      （{checked}確認）
    </p>
  );
}

export default function ChromebookPage() {
  const stop = getCompany("dospara-kaitori").notice;
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "Chromebookの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">CHROMEBOOK</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Chromebook（クロームブック）買取｜対象の3社と、売る前の初期化・自動更新の期限の調べ方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          Chromebook は、ハードオフ宅配買取・イオシス・ラクウル（ソフマップ）の3社が、公式サイトで買取対象として案内しています。売る前に、ファイルを保存し、初期化（Powerwash）を済ませ、自動更新の期限と型番を控えておきます。学校や職場の端末は利用者側で初期化できないため、先に管理者へ連絡します。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">Chromebook を買い取る業者と、買取対象外の業者</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table min-w-[640px]">
              <thead><tr><th>業者</th><th>Chromebook</th><th>公式の記載</th></tr></thead>
              <tbody>
                {rowsShops.map((r) => (
                  <tr key={r.name}>
                    <th scope="row"><Link href={r.href} className="text-chalk underline underline-offset-4">{r.name}</Link></th>
                    <td>{r.ok}</td>
                    <td>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {stop?.intakeStop && (
            <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
              ドスパラは、Chromebook 以外の品目も含めて、宅配買取の申し込みを停止しています（{jaDate(stop.checked)}公式確認。店頭買取は受付中）。
            </p>
          )}
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            パソコンを扱う業者でも、Chromebook は受け付けないことがあります。上の表にない業者に売る場合は、申し込む前に買取対象をご確認ください。
          </p>
          <Src keys={rowsShops.map((r) => r.src)} checked={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">3社の送料・入金と、受け付けない状態</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            3社とも宅配で売れます。店頭で売りたい場合は、イオシスかハードオフの店舗に、Chromebook の取り扱いを確認してから持ち込みます。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table min-w-[720px]">
              <thead><tr><th>項目</th><th>ハードオフ宅配買取</th><th>イオシス</th><th>ラクウル</th></tr></thead>
              <tbody>
                {rowsCond.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    {r.slice(1).map((c, i) => <td key={i}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {getCompany("hardoff").holiday && (
            <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
              ハードオフ宅配買取は、12月24日以降の集荷分の支払いが、2027年1月4日（月）以降になる可能性があると案内しています（2026年12月23日確認）。
            </p>
          )}
          <p className="mt-3 text-xs leading-loose text-steel-500">
            ※ 各社の公式サイトの記載の要約です（確認日：{condDates}）。出典と詳しい条件は、上の表の業者名から各社のページをご覧ください。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Chromebook を売る前の初期化（Powerwash）</h2>
          <div className="mt-4 space-y-4">
            {steps.map((c, i) => (
              <div key={c.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>
                  {c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-8 font-display text-base text-steel-900">学校・職場の Chromebook は、管理者に連絡する</h3>
          <p className="mt-2 max-w-3xl text-sm leading-loose text-steel-800">
            職場や学校で使っている Chromebook は、利用者側で初期化できません。初期化するには管理者への連絡が必要です。
          </p>
          <Src keys={["reset"]} checked={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">自動更新の期限の調べ方</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Chromebook の自動更新は10年間です。期限を過ぎると、セキュリティの更新、不具合の修正、新機能が届かなくなります。起算はプラットフォームのリリース日で、買った日ではありません。
          </p>
          <h3 className="mt-6 font-display text-base text-steel-900">本体の設定で確認する</h3>
          <ol className="mt-3 max-w-3xl list-decimal space-y-2 pl-5 text-sm leading-loose text-steel-700">
            {updateSteps.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <h3 className="mt-6 font-display text-base text-steel-900">機種名と型番で確認する</h3>
          <p className="mt-2 max-w-3xl text-sm leading-loose text-steel-800">
            Google の「自動更新ポリシー」のページに、メーカーと機種ごとの期限が掲載されています。ASUS の CX1 や Acer の 314 のように、同じ名前でも型番によって期限が異なる機種があります。
          </p>
          <div className="mt-4 max-w-3xl overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead><tr><th>機種（型番）</th><th>自動更新の期限</th></tr></thead>
              <tbody>
                {rowsAue.map((r) => (
                  <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <Src keys={["schedule", "aue"]} checked={CHECKED_UPDATE} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Chromebook の買取についてよくある質問</h2>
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
