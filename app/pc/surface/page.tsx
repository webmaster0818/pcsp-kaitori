import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PriceTable from "@/components/PriceTable";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "Surface（サーフェス）の買取価格｜Pro・Laptop・Goのシリーズ別上限とWindows 11対象モデル【2026年12月15日確認】";
const DESC =
  "Surface（サーフェス）の買取価格をシリーズ別に、パソコン工房の価格表209件から整理しました。買取上限はPro 9が46,000〜86,000円、Pro 7が9,000〜33,000円、Laptop 5が45,000〜85,000円（2026年12月15日確認）。Windows 11対応モデルも掲載しています。";
const PATH = "/pc/surface/";
const CHECKED = "2026年12月3日";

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
  datePublished: "2026-12-03",
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  "w11": {
    "label": "Microsoft「Windows 11 にアップグレードできる Surface デバイスはどれですか?」",
    "url": "https://support.microsoft.com/ja-jp/surface/drivers-firmware/which-surface-devices-can-be-upgraded-to-windows-11"
  },
  "life": {
    "label": "Microsoft「Surface デバイス ドライバーとファームウェアのライフサイクル」",
    "url": "https://learn.microsoft.com/ja-jp/surface/surface-driver-firmware-lifecycle-support"
  },
  "model": {
    "label": "Microsoft「Surface モデルを見つける」",
    "url": "https://support.microsoft.com/ja-jp/surface/models/find-out-which-surface-model-you-have"
  },
  "reset": {
    "label": "Microsoft「Surface をリセットまたは回復する」",
    "url": "https://support.microsoft.com/ja-jp/surface/drivers-firmware/reset-or-recover-your-surface"
  },
  "kb": {
    "label": "パソコン工房「Surface 買取価格表」",
    "url": "https://www.pc-koubou.jp/kaitori/re/microsoft_pricelist.html"
  },
  "kbg": {
    "label": "パソコン工房 宅配買取の案内",
    "url": "https://www.pc-koubou.jp/kaitori/re/shop_guide_kaitori.html"
  },
  "dos": {
    "label": "ドスパラ 中古買取",
    "url": "https://www.dospara.co.jp/used-buy.html"
  },
  "geo": {
    "label": "ゲオ「Surface」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=Surface"
  }
};

const rows0: string[][] = [
  [
    "Surface Pro 6",
    "2018年10月16日",
    "2023年6月30日（終了）",
    "16件"
  ],
  [
    "Surface Pro 7",
    "2019年10月22日",
    "2025年10月30日（終了）",
    "9件"
  ],
  [
    "Surface Pro X（SQ1・SQ2）",
    "2019年11月5日・2020年10月13日",
    "2025年8月10日（終了）",
    "9件"
  ],
  [
    "Surface Pro 8",
    "2021年10月5日",
    "2027年10月5日",
    "7件"
  ],
  [
    "Surface Pro 9",
    "2022年10月25日",
    "2028年10月25日",
    "10件"
  ],
  [
    "Surface Laptop 2",
    "2018年10月16日",
    "2022年12月27日（終了）",
    "32件"
  ],
  [
    "Surface Laptop 3",
    "2019年10月22日",
    "2024年7月30日（終了）",
    "22件"
  ],
  [
    "Surface Laptop 4",
    "2021年4月15日",
    "2027年4月15日",
    "17件"
  ],
  [
    "Surface Laptop 5",
    "2022年10月25日",
    "2028年10月25日",
    "13件"
  ],
  [
    "Surface Laptop（第7世代・Snapdragon）",
    "2024年6月18日",
    "2030年9月10日",
    "40件"
  ],
  [
    "Surface Laptop 13インチ（第1版）",
    "2025年5月20日",
    "2031年5月20日",
    "4件"
  ],
  [
    "Surface Laptop Go",
    "2020年10月13日",
    "2024年10月13日（終了）",
    "7件"
  ],
  [
    "Surface Laptop Go 2",
    "2022年6月7日",
    "2028年6月7日",
    "8件"
  ],
  [
    "Surface Laptop Go 3",
    "2023年10月3日",
    "2029年10月3日",
    "9件"
  ],
  [
    "Surface Laptop Studio",
    "2021年10月5日",
    "2027年10月5日",
    "4件"
  ],
  [
    "Surface Go 3",
    "2021年10月5日",
    "2027年10月5日",
    "3件"
  ]
];
const rows1: string[][] = [
  [
    "アップグレードできる",
    "Surface Book 2（第8世代Core i5-8350U・i7-8650U搭載のもののみ）、Book 3、Go 2、Laptop 2・3・4、Laptop Go、Pro 6・7・7+、Pro X、Studio 2"
  ],
  [
    "アップグレードできない",
    "Surface Book（第1世代）、Book 2（第7世代Core i5-7300U搭載のもののみ）、Go（第1世代）、Laptop（第1世代）、Surface 3、Pro（第1世代）〜Pro 4、Pro（第5世代）、Studio（第1世代）"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "パソコン工房買取",
    "d": "価格表は「買取上限価格」で、傷や付属品の欠品がある場合は減額と明記されています。正常動作しないもの、付属品がないため動作に支障をきたすもの、修理跡のあるもの、購入時のローン残債が残っているものは取り扱いできないとされています。送料は1点あたりの参考買取上限価格が12,000円以上で負担と案内され、価格表の210件のうち204件が12,000円以上でした（当サイト集計）。",
    "href": "/kaitori/pc-koubou/"
  },
  {
    "t": "ドスパラ中古買取",
    "d": "Windows 11に対応するIntel第8世代以降のパソコンとタブレット端末が対象です。傷・汚れ・破損・付属品の欠品・外箱の欠品は減額の対象で、電源が入らないなど正常起動しない商品、セキュリティロックやBIOSパスワードがかかっている商品は対象外と記載されています。",
    "href": "/kaitori/dospara-kaitori/"
  },
  {
    "t": "ゲオの買取（スマホ・タブレット）",
    "d": "「Surface」の検索結果に表示されたのは、Androidスマートフォンの「Surface Duo 2」（SIMフリー・128GB／256GB）の4件のみで、Surface ProやSurface Laptopの行はありませんでした。",
    "href": "/kaitori/geo-kaitori/"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "Surfaceアプリでモデル名を確かめる",
    "d": "Microsoftは、モデルを見つける最も簡単な方法としてSurfaceアプリを案内しています。アプリの「デバイス情報」を展開し、「Surface モデル」の値を確認します。「システム情報」の「システム モデル」「システム SKU」でも確認できます。"
  },
  {
    "t": "CPU・メモリ・ストレージ・色と型番を控える",
    "d": "価格表の行は、CPU・メモリ・ストレージ・色ごとの型番で分かれています。たとえばSurface Pro 9はCore i5とi7、128GB〜512GB、4色の組み合わせで10件です。申し込みの前に型番まで確認します。"
  },
  {
    "t": "「すべて削除する」とドライブの完全クリーンアップを選ぶ",
    "d": "Microsoftは、売却やリサイクルの場合は「この PC を初期状態に戻す」で「すべて削除する」を選び、ドライブの完全クリーンアップを行うよう案内しています。1〜2時間かかることがある一方、削除したファイルの他者による回復が困難になると記載されています。"
  },
  {
    "t": "電源アダプターなどの付属品をそろえる",
    "d": "付属品の欠品は減額の対象で、欠品により動作に支障をきたすものは取り扱いできないとされています。キーボードなど別売りの製品を一緒に送る場合の扱いは、申し込み前に各社にご確認ください。"
  }
];

const price = {
  "heading": "サーフェスの買取上限は、Surface Pro 9で46,000〜86,000円、Pro 7で9,000〜33,000円です",
  "lead": "パソコン工房の「Surface 買取価格表」209件を、シリーズごとに最も低い行と最も高い行でまとめました。同じシリーズでも、CPU・メモリ・ストレージで金額が変わります。金額は各社が公開している表示を転記したもので、当サイトの査定額ではありません。日々変わるため、申し込む前に各社のページをご確認ください。",
  "tables": [
    {
      "head": [
        "シリーズ",
        "掲載件数",
        "買取上限価格",
        "最も低い構成〜最も高い構成"
      ],
      "rows": [
        [
          "Surface Laptop（第7世代・Snapdragon）",
          "40件",
          "64,000〜107,000円",
          "13.8インチ/X Plus/16GB/256GB〜15インチ/X Elite/32GB/1TB"
        ],
        [
          "Surface Laptop 13インチ（第1版）",
          "4件",
          "60,000〜63,000円",
          "X Plus/16GB/256GB〜X Plus/16GB/512GB"
        ],
        [
          "Surface Laptop 5",
          "13件",
          "45,000〜85,000円",
          "13.5インチ/i5-1235U/8GB/256GB〜15インチ/i7-1255U/32GB/1TB"
        ],
        [
          "Surface Laptop 4",
          "17件",
          "26,000〜70,000円",
          "13.5インチ/R5 4680U/8GB/256GB〜15インチ/i7-1185G7/32GB/1TB"
        ],
        [
          "Surface Laptop 3",
          "22件",
          "17,000〜35,000円",
          "15インチ/R5 3580U/8GB/128GB〜13.5インチ/i7-1065G7/16GB/1TB"
        ],
        [
          "Surface Laptop 2",
          "32件",
          "9,000〜23,000円",
          "13.5インチ Core i5/8GB/128GB〜13.5インチ Core i7/16GB/1TB"
        ],
        [
          "Surface Laptop Studio",
          "4件",
          "50,000〜75,000円",
          "Core i5/16GB/256GB〜Core i7/32GB/1TB"
        ],
        [
          "Surface Laptop Go 3",
          "8件",
          "40,000〜51,000円",
          "12.4インチ/i5-1235U/8GB/128GB〜12.4インチ/i5-1235U/16GB/256GB"
        ],
        [
          "Surface Laptop Go 2",
          "8件",
          "26,000〜30,000円",
          "12.4インチ/i5-1135G7/8GB/128GB〜12.4インチ/i5-1135G7/8GB/256GB"
        ],
        [
          "Surface Laptop Go",
          "7件",
          "12,000〜19,000円",
          "12.4インチ/i5-1035G1/4GB/64GB〜12.4インチ/i5-1035G1/8GB/128GB"
        ],
        [
          "Surface Pro 9",
          "10件",
          "46,000〜86,000円",
          "Core i5-1235U/8GB/128GB〜Core i7-1255U/16GB/512GB"
        ],
        [
          "Surface Pro 8",
          "7件",
          "34,000〜58,000円",
          "Core i5-1135G7/8GB/128GB〜Core i7-1185G7/16GB/512GB"
        ],
        [
          "Surface Pro X",
          "9件",
          "18,000〜32,000円",
          "SQ1/8GB/128GB〜SQ2/16GB/512GB"
        ],
        [
          "Surface Pro 7",
          "9件",
          "9,000〜33,000円",
          "Core i3-1005G1/4GB/128GB〜Core i7-1065G7/16GB/512GB"
        ],
        [
          "Surface Pro 6",
          "16件",
          "8,000〜21,000円",
          "Core i5-8250U/8GB/128GB〜Core i7-8650U/16GB/1TB"
        ],
        [
          "Surface Go 3",
          "3件",
          "12,000〜20,000円",
          "Pentium Gold/8GB/128GB〜LTE Advanced Core i3/8GB/128GB"
        ]
      ]
    }
  ],
  "notes": [
    "「買取上限価格」は、傷や付属品の欠品がある場合に減額される金額です。",
    "土日祝と5の付く日に申し込むと、表示が10%高い「中古の日適用」の金額になると案内されています。表は適用前の金額です。",
    "Surface Pro 10・Pro 11の行は、価格表にありませんでした。"
  ],
  "sources": [
    {
      "label": "パソコン工房「Surface 買取価格表」",
      "url": "https://www.pc-koubou.jp/kaitori/re/microsoft_pricelist.html"
    }
  ],
  "checked": "2026年12月15日"
};

const faqs = [
  {
    q: "サーフェスは今いくらで売れますか？",
    a: "2026年12月15日のパソコン工房の買取価格表では、買取上限がSurface Pro 9で46,000〜86,000円、Pro 8で34,000〜58,000円、Pro 7で9,000〜33,000円、Laptop 5で45,000〜85,000円、Laptop 4で26,000〜70,000円です。傷や付属品の欠品があると減額されます。",
  },
  {
    "q": "サービス終了日を過ぎたSurfaceは、Windowsの更新も受けられなくなりますか？",
    "a": "Microsoftは、デバイスのサービス期間が終了した後も、Windowsライフサイクルポリシーに従ってWindows OSの機能とセキュリティ更新プログラムを受け取ると説明しています。終了するのは、Surface用のドライバーとファームウェアの更新です（2026年12月3日確認）。"
  },
  {
    "q": "Surface Pro（第5世代）はWindows 11にできますか？",
    "a": "Microsoftの公式ページでは、Surface Pro（第5世代）はWindows 11にアップグレードできないモデルとして掲載されています。Surface Pro 6は、アップグレードできるモデルに含まれます（2026年12月3日確認）。"
  },
  {
    "q": "Surface Pro 11やSurface Pro 10の行はありますか？",
    "a": "2026年12月3日時点のパソコン工房のSurface買取価格表には、Pro 10とPro 11の行はありませんでした。Laptopは第7世代と13インチの行があります。掲載のないモデルの可否は各社にご確認ください。"
  }
];

const related = [
  {
    "href": "/pc/surface-pro-x/",
    "label": "Surface Pro Xの買取",
    "desc": "価格表9件のSQ1・SQ2の構成と終了したドライバー更新"
  },
  {
    "href": "/pc/surface-pro-9/",
    "label": "Surface Pro 9の買取",
    "desc": "価格表10件の構成と2028年10月までのドライバー更新"
  },
  {
    "href": "/pc/surface-laptop/",
    "label": "Surface Laptopの買取",
    "desc": "価格表128件の世代・画面サイズ・CPU別の内訳と型番で分かれる行"
  },
  {
    "href": "/pc/surface-pro-6/",
    "label": "Surface Pro 6の買取",
    "desc": "価格表16件の構成とサービス終了後のWindows 11対応"
  },
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "売却前の判断ポイントとデータ消去の責任"
  },
  {
    "href": "/tablet/",
    "label": "タブレットの買取",
    "desc": "iPad・Androidタブレットの確認事項"
  },
  {
    "href": "/guide/pc-storage-shokyo/",
    "label": "パソコンのストレージ消去",
    "desc": "回復キーとドライブのクリーニング"
  },
  {
    "href": "/kaitori/pc-koubou/",
    "label": "パソコン工房買取の一次確認情報",
    "desc": "送料・返送料・入金・データ消去"
  },
  {
    "href": "/kaitori/dospara-kaitori/",
    "label": "ドスパラ中古買取の一次確認情報",
    "desc": "送料・返送料・入金・データ消去"
  },
  {
    "href": "/compare/",
    "label": "掲載サービスの統一比較表",
    "desc": "送料・返送料・入金・データ消去"
  }
];

export default function SurfacePage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Windows PC・ノートPCの買取", path: "/pc/" },
          { name: "Surfaceの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">SURFACE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          Surface（サーフェス）の買取価格｜シリーズ別の買取上限と、Windows 11に対応するモデル
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          SurfaceはPro・Laptop・Goなどのシリーズに分かれ、同じ名前でも世代によってWindows 11への対応や、Microsoftによる更新の期間が異なります。本ページでは、Microsoftの公式ページの対象モデルとサービス終了日、パソコン工房のSurface買取価格表の内訳、買取の対象条件を、{CHECKED}に開いて確認した内容で整理しています。買取価格は、2026年12月15日に各社のページで確認した表示を次の表に転記しています。
        </p>

        <PriceTable {...price} />

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">更新の終了日を過ぎたSurface Pro 6やSurface Laptop 2も、価格表に掲載されています</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Microsoftが公表しているドライバーとファームウェアのサービス終了日と、パソコン工房のSurface買取価格表（全210件）のシリーズ別の件数を当サイトで並べた表です。終了日を過ぎたシリーズも価格表に残っており、終了日だけで買取の可否が決まるわけではありません。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead><tr><th>シリーズ</th><th>リリース日</th><th>ドライバー・ファームウェアのサービス終了日</th><th>価格表の件数</th></tr></thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    {r.map((c, i) => <td key={i}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.life.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.life.label}</a>／<a href={SRC.kb.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.kb.label}</a>（{CHECKED}確認・件数は当サイト集計）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Windows 11にアップグレードできるモデルとできないモデル</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            Microsoftの公式ページでは、Windows 11が最初から入っていないモデルが次のように分けられています。ドスパラは、買取の対象を「Windows11に対応している商品（Intel 第8世代以降のCPU搭載）」とし、Windows 11非対応のパソコンを対象外としています。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              
              <tbody>
                {rows1.map((r) => (
                  <tr key={r.join("|")}>
                    <th className="w-48 md:w-64">{r[0]}</th><td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.w11.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.w11.label}</a>／<a href={SRC.dos.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dos.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">買取サービスの対象条件と減額の条件</h2>
          <div className="mt-4 space-y-4">
            {cards2.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.kb.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.kb.label}</a>／<a href={SRC.kbg.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.kbg.label}</a>／<a href={SRC.dos.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dos.label}</a>／<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Surfaceを売る前の手順</h2>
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
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.model.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.model.label}</a>／<a href={SRC.kb.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.kb.label}</a>／<a href={SRC.reset.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.reset.label}</a>／<a href={SRC.kbg.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.kbg.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">Surfaceの買取についてよくある質問</h2>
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
