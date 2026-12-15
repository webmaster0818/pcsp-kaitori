import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PriceTable from "@/components/PriceTable";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPadの買取価格一覧｜第11〜第7世代・Air・mini・Proの3社の金額と調べ方【2026年12月15日確認】";
const DESC =
  "iPadの買取価格を、ゲオ・Mac買取ネット・ネットオフの公式ページで確認しました。ゲオの中古はiPad（第10世代）64GBが32,000〜40,000円、第9世代64GBが20,800〜26,000円です（Wi-Fi、2026年12月15日確認）。Air・mini・Proの金額と価格の見方も掲載。";
const PATH = "/tablet/kaitori-kakaku/";
const CHECKED = "2026年12月2日";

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
  datePublished: "2026-12-02",
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const series = [
  { s: "iPad Pro", rows: "583件", cell: "384件", mkn: "iPad Pro 7 11インチ（M4・11インチ）", geo: "Pro 13ｲﾝﾁ (M5)", ati: "最大158,000円" },
  { s: "iPad Air", rows: "308件", cell: "248件", mkn: "iPad Air 6 11インチ（M2・11インチ）", geo: "Air 13ｲﾝﾁ(M4)", ati: "最大94,000円" },
  { s: "iPad mini", rows: "262件", cell: "216件", mkn: "iPad mini 7（A17 Pro）", geo: "mini 8.5ｲﾝﾁ (A20 Pro)", ati: "最大61,000円" },
  { s: "iPad", rows: "192件", cell: "152件", mkn: "iPad 第10世代", geo: "iPad 11ｲﾝﾁ(A16)", ati: "最大57,000円" },
];

const formats = [
  {
    name: "Mac買取ネット",
    slug: "mac-kaitori-net",
    f: "型番ごとに「新品買取上限金額」と「中古品買取上限金額」",
    d: "シリーズごとの価格表（iPad・iPad Air・iPad mini・iPad Pro）に、型番の行ごとに2つの上限金額が並びます。4つの価格表の合計1,345件のうち、新品と中古品の金額が異なる行は106件（iPad Pro 46件・iPad mini 60件）で、iPadとiPad Airの価格表ではすべて同じ金額でした（当サイト集計）。中古品の金額は、状態ランク（N・S・A・B・C・J）で決まります。",
    src: [
      { label: "Mac買取ネット「iPadの買取価格表」", url: "https://www.mac-kaitori.net/buy/ipad-price" },
      { label: "Mac買取ネット「Macの状態ランクについて」", url: "https://www.mac-kaitori.net/rank" },
    ],
  },
  {
    name: "ネットオフ スマホ買取",
    slug: "netoff",
    f: "容量ごとの未開封品の価格と、状態別の減額率",
    d: "iPadの買取ページの「高価買取リスト」は、シリーズで絞り込め、容量ごとに未開封品の価格を表示しています。中古品は「買取基準と減額目安」の4段階の減額率（10〜25%・15〜30%・25〜40%・40〜60%）で示されます。バッテリー最大容量85%以上の条件は「iPhoneのみ」と記載されています。",
    src: [
      { label: "ネットオフ「iPad 買取」", url: "https://www.netoff.co.jp/mobilebuy/tablet/ipad/" },
      { label: "ネットオフ「買取基準と減額目安」", url: "https://www.netoff.co.jp/mobilebuy/criteria/" },
    ],
  },
  {
    name: "ゲオの買取（スマホ・タブレット）",
    slug: "geo-kaitori",
    f: "「〜円」の上限表示（シリーズ・世代別の一覧から）",
    d: "「iPadの買取価格」ページは、iPad mini・iPad Pro・iPad・iPad Airのシリーズごとに世代・サイズ別の項目へ分かれ、「高価買取機種ピックアップ」では「〜137,500円」のように上限の金額が表示されています。アクティベーションロックされている端末や、データ削除が完全に行われていないiPad端末は買取の対象外です。",
    src: [
      { label: "ゲオ「iPadの買取価格」", url: "https://buymobile.geo-online.co.jp/iPad/" },
      { label: "ゲオ「買取できない商品について」", url: "https://buymobile.geo-online.co.jp/guide/unsalable.html" },
    ],
  },
  {
    name: "Apple Trade In",
    slug: "apple-trade-in",
    f: "シリーズ別の最大下取り額と、シリアル番号による見積もり",
    d: "下取りを利用すると新しいiPadが7,000円〜158,000円割引になると記載され、シリーズ別の最大下取り額が示されています（上の表）。正確な下取り額の確認にはシリアル番号が必要で、見積もり額は概算です。実際の額は見積もりを下回る場合があり、検査後に低い額が通知された場合は承諾または拒否（デバイスは返却）を選べます。",
    src: [{ label: "Apple Trade In", url: "https://www.apple.com/jp/shop/trade-in" }],
  },
];

const ipadGens = [
  { m: "iPad（A16）", y: "2025年", no: "A3354／A3355", sim: "eSIMのみ", mkn: "行なし" },
  { m: "iPad（第10世代）", y: "2022年", no: "A2696／A2757", sim: "nano-SIMトレイ（右側）", mkn: "40件" },
  { m: "iPad（第9世代）", y: "2021年", no: "A2602／A2604", sim: "nano-SIMトレイ（右側）", mkn: "20件" },
];

const steps = [
  {
    t: "シリーズと世代をモデル番号で特定する",
    d: "「設定」→「一般」→「情報」で「モデル番号」の右側の部品番号をタップすると、A始まりのモデル番号が表示されます。Appleの識別ページと照らし合わせると、シリーズ・世代・Wi-Fi／Cellularの別が分かります。",
  },
  {
    t: "価格表に自分の世代の行があるかを確かめる",
    d: "上の表のとおり、2026年12月2日時点でMac買取ネットの価格表は、iPad（A16）・iPad Air（M3・M4）・iPad mini（A20 Pro）・iPad Pro（M5）の行がありませんでした。価格表にない場合は、掲載のある社と比べるか、申し込み前に対象かどうかを確認します。",
  },
  {
    t: "Cellularモデルはキャリアの行を選ぶ",
    d: "Mac買取ネットの4つの価格表では、1,345件のうち1,000件がCellularモデルのキャリア別の行でした。購入したキャリア（またはSIMフリー）で金額の行が変わります。",
  },
  {
    t: "未開封の価格か、中古の上限かを区別する",
    d: "ネットオフの高価買取リストは未開封品の価格、Mac買取ネットは中古品の上限金額、ゲオのピックアップは上限の金額です。使用済みのiPadを売る場合は、未開封品の価格からそのまま比べず、各社の状態の基準を確認します。",
  },
  {
    t: "「探す」を解除して初期化してから送る",
    d: "ゲオは、アクティベーションロックされている端末とデータ削除が完全に行われていないiPad端末を対象外としています。",
  },
];

const price = {
  "heading": "iPadの中古は、ゲオで第10世代64GBが最大40,000円、第9世代64GBが最大26,000円です",
  "lead": "無印のiPadは世代・容量ごとに、Pro・Air・miniは代表的な機種を、Wi-Fiモデルの金額で並べました。金額は各社が公開している表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。",
  "tables": [
    {
      "caption": "iPad（無印）",
      "head": [
        "世代・容量",
        "ゲオ 未使用",
        "ゲオ 中古",
        "Mac買取ネット 中古の上限",
        "ネットオフ 未開封品"
      ],
      "rows": [
        [
          "iPad（A16・第11世代） 128GB",
          "57,200円",
          "40,000〜50,000円",
          "—",
          "53,550円"
        ],
        [
          "iPad（A16・第11世代） 256GB",
          "69,300円",
          "48,000〜60,000円",
          "—",
          "66,150円"
        ],
        [
          "iPad（A16・第11世代） 512GB",
          "85,800円",
          "62,400〜78,000円",
          "—",
          "82,950円"
        ],
        [
          "iPad（第10世代） 64GB",
          "44,000円",
          "32,000〜40,000円",
          "25,000円",
          "46,200円"
        ],
        [
          "iPad（第10世代） 256GB",
          "53,900円",
          "39,200〜49,000円",
          "26,000円",
          "49,350円"
        ],
        [
          "iPad（第9世代） 64GB",
          "33,000円",
          "20,800〜26,000円",
          "14,000円",
          "32,550円"
        ],
        [
          "iPad（第9世代） 256GB",
          "41,800円",
          "28,000〜35,000円",
          "19,000円",
          "35,700円"
        ],
        [
          "iPad（第8世代） 32GB",
          "22,000円",
          "9,600〜12,000円",
          "5,000円",
          "19,950円"
        ],
        [
          "iPad（第8世代） 128GB",
          "28,600円",
          "16,000〜20,000円",
          "8,000円",
          "23,100円"
        ],
        [
          "iPad（第7世代） 32GB",
          "18,000円",
          "5,600〜7,000円",
          "2,500円",
          "15,750円"
        ],
        [
          "iPad（第7世代） 128GB",
          "21,000円",
          "9,600〜12,000円",
          "4,500円",
          "17,850円"
        ]
      ]
    },
    {
      "caption": "iPad Pro・iPad Air・iPad miniの代表的な機種",
      "head": [
        "世代・容量",
        "ゲオ 未使用",
        "ゲオ 中古",
        "Mac買取ネット 中古の上限",
        "ネットオフ 未開封品"
      ],
      "rows": [
        [
          "iPad Pro 11インチ（M4） 256GB",
          "110,000円",
          "80,000〜100,000円",
          "78,000円",
          "121,800円"
        ],
        [
          "iPad Pro 12.9インチ（第5世代） 128GB",
          "73,700円",
          "53,600〜67,000円",
          "52,000円",
          "80,850円"
        ],
        [
          "iPad Pro 11インチ（第3世代） 128GB",
          "61,000円",
          "46,400〜58,000円",
          "38,000円",
          "68,250円"
        ],
        [
          "iPad Air 11インチ（M3） 128GB",
          "75,900円",
          "54,400〜68,000円",
          "—",
          "77,700円"
        ],
        [
          "iPad Air 11インチ（M2） 128GB",
          "71,500円",
          "50,400〜63,000円",
          "39,000円",
          "69,300円"
        ],
        [
          "iPad Air（第5世代） 64GB",
          "46,200円",
          "33,600〜42,000円",
          "24,000円",
          "50,400円"
        ],
        [
          "iPad Air（第4世代） 64GB",
          "34,100円",
          "25,600〜32,000円",
          "20,000円",
          "39,900円"
        ],
        [
          "iPad mini 7（A17 Pro）128GB",
          "57,200円",
          "38,400〜48,000円",
          "38,000円",
          "66,150円"
        ],
        [
          "iPad mini 6（第6世代）64GB",
          "36,300円",
          "26,400〜33,000円",
          "24,000円",
          "39,900円"
        ],
        [
          "iPad mini 5（第5世代）64GB",
          "18,000円",
          "11,200〜14,000円",
          "7,000円",
          "21,000円"
        ],
        [
          "iPad mini 4 64GB",
          "7,700円",
          "3,200〜4,000円",
          "2,000円",
          "2,100円"
        ]
      ]
    }
  ],
  "notes": [
    "ゲオは「買取価格の検索結果」の中古の下限〜上限、Mac買取ネットは「中古品買取上限金額」、ネットオフは未開封品の金額です。条件が異なるため、同じ列どうしで比べてください。",
    "「—」は、確認した日のページに該当する行がなかったものです。",
    "ほかの世代・容量の金額は、iPad Pro・iPad Air・iPad miniの各ページに掲載しています。"
  ],
  "sources": [
    {
      "label": "ゲオ「iPadの買取価格」（世代別の検索結果）",
      "url": "https://buymobile.geo-online.co.jp/iPad/"
    },
    {
      "label": "Mac買取ネット「iPadの買取価格表」",
      "url": "https://www.mac-kaitori.net/buy/ipad-price"
    },
    {
      "label": "Mac買取ネット「iPad Proの買取価格表」",
      "url": "https://www.mac-kaitori.net/buy/ipad-pro-price"
    },
    {
      "label": "Mac買取ネット「iPad Airの買取価格表」",
      "url": "https://www.mac-kaitori.net/buy/ipad-air-price"
    },
    {
      "label": "Mac買取ネット「iPad miniの買取価格表」",
      "url": "https://www.mac-kaitori.net/buy/ipad-mini-price"
    },
    {
      "label": "ネットオフ「iPad 買取」",
      "url": "https://www.netoff.co.jp/mobilebuy/tablet/ipad/"
    }
  ],
  "checked": "2026年12月15日"
};

const faqs = [
  {
    q: "iPadは今いくらで売れますか？",
    a: "2026年12月15日のゲオの表示では、Wi-Fiモデルの中古は、iPad（A16）128GBが40,000〜50,000円、第10世代64GBが32,000〜40,000円、第9世代64GBが20,800〜26,000円、第8世代32GBが9,600〜12,000円、第7世代32GBが5,600〜7,000円です。実際の金額は査定で決まります。",
  },
  {
    q: "発売から5年のiPadはいくらで売れますか？",
    a: "2021年発売のiPad（第9世代）は、Wi-Fiモデルの中古で、ゲオが64GB 20,800〜26,000円・256GB 28,000〜35,000円、Mac買取ネットの上限が64GB 14,000円・256GB 19,000円でした（2026年12月15日確認）。同じ2021年発売のiPad Pro 11インチ（第3世代）128GBは、ゲオで46,400〜58,000円です。",
  },
  {
    q: "iPad miniの最大下取り額が、無印のiPadより高いのはなぜですか？",
    a: "Apple Trade Inの公式ページでは、iPad miniが最大61,000円、iPadが最大57,000円と記載されていました（2026年12月2日確認）。理由は公式ページに書かれていません。最大額は最も条件の良い機種の値で、お手元の機種の額はシリアル番号で見積もる必要があります。",
  },
  {
    q: "Mac買取ネットで「新品」と「中古品」の上限金額が同じなのはなぜですか？",
    a: "理由は価格表に書かれていません。当サイトの集計では、4つの価格表1,345件のうち1,239件で同じ金額でした。異なる106件は、iPad mini 7とiPad Proの一部の行でした。",
  },
  {
    q: "無印のiPad（A16）は第11世代と同じですか？",
    a: "Appleの識別ページでの名称は「iPad（A16）」、ゲオの表記は「iPad 11ｲﾝﾁ(A16)」、ネットオフの表記は「iPad 第11世代 (A16)」でした。呼び名が社によって異なるため、モデル番号（Wi-FiモデルはA3354）で照合してください。",
  },
];

export default function TabletKaitoriKakakuPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPad・タブレットの買取", path: "/tablet/" },
          { name: "iPadの買取価格の調べ方", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPAD PRICE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPadの買取価格一覧｜世代別の3社の金額と、各社の価格の示し方
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPadの買取価格は、どの社でも同じ形で示されているわけではありません。中古品の上限金額を型番ごとに並べる社、未開封品の価格と減額率を分けて示す社、上限の金額だけを示す社、シリアル番号で見積もる下取りがあります。さらに、最新の世代が価格表に載っているかどうかも社によって異なります。本ページでは、4シリーズ（iPad Pro・iPad Air・iPad mini・iPad）の価格表を当サイトで数えた結果と、4社の価格の示し方を、{CHECKED}に各社の公式ページを開いて確認した内容で整理しています。機種ごとの金額は、2026年12月15日に確認した表示を次の表に転記しています。
        </p>

        <PriceTable {...price} />

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">4シリーズの価格表は合計1,345件。最新の世代の掲載状況は社によって異なります</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            Mac買取ネットの4つの価格表の件数と最新の行、ゲオの一覧の先頭の項目、Apple Trade Inのシリーズ別の最大下取り額を当サイトで並べた表です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>シリーズ</th>
                  <th>Mac買取ネットの件数</th>
                  <th>うちCellular</th>
                  <th>Mac買取ネットの最新の行</th>
                  <th>ゲオの一覧の先頭</th>
                  <th>Apple Trade In</th>
                </tr>
              </thead>
              <tbody>
                {series.map((r) => (
                  <tr key={r.s}>
                    <td>{r.s}</td>
                    <td>{r.rows}</td>
                    <td>{r.cell}</td>
                    <td>{r.mkn}</td>
                    <td>{r.geo}</td>
                    <td>{r.ati}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href="https://www.mac-kaitori.net/buy/ipad-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPadの買取価格表」</a>・<a href="https://www.mac-kaitori.net/buy/ipad-air-price" className="underline" rel="nofollow noopener" target="_blank">「iPad Air」</a>・<a href="https://www.mac-kaitori.net/buy/ipad-mini-price" className="underline" rel="nofollow noopener" target="_blank">「iPad mini」</a>・<a href="https://www.mac-kaitori.net/buy/ipad-pro-price" className="underline" rel="nofollow noopener" target="_blank">「iPad Pro」</a>／<a href="https://buymobile.geo-online.co.jp/iPad/" className="underline" rel="nofollow noopener" target="_blank">ゲオ「iPadの買取価格」</a>／<a href="https://www.apple.com/jp/shop/trade-in" className="underline" rel="nofollow noopener" target="_blank">Apple Trade In</a>（{CHECKED}確認・当サイト集計）。最新の行の括弧内は、部品番号をAppleの名称・ネットオフの表記と照合した結果です。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">4社の価格の示し方</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            送料・入金・データ消去などの条件は、社名のリンク先（当サイトの一次確認ページ）でご確認いただけます。
          </p>
          <div className="space-y-4">
            {formats.map((c) => (
              <div key={c.slug} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">
                  <Link href={`/kaitori/${c.slug}/`} className="hover:text-vermilion">{c.name}</Link>
                  <span className="ml-2 text-xs text-steel-500">{c.f}</span>
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
                <p className="mt-2 text-xs leading-loose text-steel-500">
                  出典：
                  {c.src.map((s, i) => (
                    <span key={s.url}>
                      {i > 0 && "／"}
                      <a href={s.url} className="underline" rel="nofollow noopener" target="_blank">{s.label}</a>
                    </span>
                  ))}
                  （{CHECKED}確認）
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">無印のiPadは、A16が価格表にない社があります</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            無印のiPadの新しい3世代について、Appleの識別ページのモデル番号（Wi-Fi／Wi-Fi + Cellular）とSIMの方式、Mac買取ネットのiPad価格表（全192件）の件数を並べました。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Appleの名称</th>
                  <th>発売年</th>
                  <th>モデル番号</th>
                  <th>SIM</th>
                  <th>Mac買取ネットの行</th>
                </tr>
              </thead>
              <tbody>
                {ipadGens.map((r) => (
                  <tr key={r.m}>
                    <td>{r.m}</td>
                    <td>{r.y}</td>
                    <td>{r.no}</td>
                    <td>{r.sim}</td>
                    <td>{r.mkn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href="https://support.apple.com/ja-jp/108043" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPadのモデルを識別する」</a>／<a href="https://www.mac-kaitori.net/buy/ipad-price" className="underline" rel="nofollow noopener" target="_blank">Mac買取ネット「iPadの買取価格表」</a>（{CHECKED}確認・当サイト集計）。ゲオ・ネットオフの価格ページにはA16の項目がありました。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPadの買取価格を調べる手順</h2>
          <div className="space-y-4">
            {steps.map((c, i) => (
              <div key={c.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-steel-500">
            出典：<a href="https://support.apple.com/ja-jp/106343" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPhone、iPad、iPod touchのモデル番号を調べる」</a>／<a href="https://support.apple.com/ja-jp/108043" className="underline" rel="nofollow noopener" target="_blank">Apple サポート「iPadのモデルを識別する」</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPadの買取価格についてよくある質問</h2>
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
            {[
              { href: "/tablet/", label: "iPad・タブレットの買取", desc: "モデルの見分け方と宅配買取サービスの条件比較" },
              { href: "/tablet/ipad-pro/", label: "iPad Proの買取", desc: "Wi-Fi・Cellular・ガラスの種類で分かれる価格表" },
              { href: "/tablet/ipad-air/", label: "iPad Airの買取", desc: "11インチ／13インチの見分け方と掲載範囲" },
              { href: "/tablet/ipad-mini/", label: "iPad miniの買取", desc: "買取店ごとに異なる世代の呼び名" },
              { href: "/iphone/kaitori-kakaku/", label: "iPhoneの買取価格の調べ方", desc: "6社の価格表示と状態ランク・バッテリーの条件" },
              { href: "/guide/activation-lock/", label: "アクティベーションロックの解除", desc: "「iPadを探す」の解除" },
            ].map((g) => (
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
