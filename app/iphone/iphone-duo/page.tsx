import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "iPhone Duoの買取｜日本のモデル番号A3719と、価格一覧40件で分かれる条件【2026年12月3日確認】";
const DESC =
  "iPhone Duoは、ゲオの価格一覧40件で金額が分かれる条件が容量だけでした。日本のモデル番号A3719、SIMトレイのない仕様、ネットオフの状態区分、Apple Trade Inの一覧での扱いを整理しています（2026年12月3日確認）。";
const PATH = "/iphone/iphone-duo/";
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
  dateModified: "2026-12-03",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = {
  "geo": {
    "label": "ゲオ「iPhone Duo」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=iPhone+Duo"
  },
  "net": {
    "label": "ネットオフ「iPhone Duo 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/iphone/iphoneduo/iphoneduo.html"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "id": {
    "label": "Apple「iPhoneのモデルを識別する」",
    "url": "https://support.apple.com/ja-jp/108044"
  },
  "spec": {
    "label": "Apple「iPhone Duo 仕様」",
    "url": "https://www.apple.com/jp/iphone-duo/specs/"
  },
  "before": {
    "label": "Apple「iPhoneやiPadを売却、譲渡、下取りに出す前にやっておくべきこと」",
    "url": "https://support.apple.com/ja-jp/109511"
  },
  "ti": {
    "label": "Apple「iPhoneの下取り額」",
    "url": "https://www.apple.com/jp/shop/browse/overlay/tradein_landing/iphone_values"
  },
  "nico": {
    "label": "にこスマ買取「iPhoneの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/iphone"
  }
};

const rows0: string[][] = [
  [
    "256GB",
    "10件（色2 × キャリア区分5）",
    "約89.6%",
    "80%"
  ],
  [
    "512GB",
    "10件（色2 × キャリア区分5）",
    "88%",
    "80%"
  ],
  [
    "1TB",
    "10件（色2 × キャリア区分5）",
    "約87.4%",
    "80%"
  ],
  [
    "2TB",
    "10件（色2 × キャリア区分5）",
    "約87.6%",
    "80%"
  ]
];
const rows1: string[][] = [
  [
    "日本のモデル番号",
    "A3719（米国はA3447、中国本土はA3721、その他の国・地域はA3720）"
  ],
  [
    "容量・色",
    "256GB・512GB・1TB・2TB／ナイトスカイ・スターホワイト"
  ],
  [
    "SIM",
    "デュアルeSIM。物理的なSIMカードには非対応で、SIMトレイはない"
  ],
  [
    "生体認証",
    "サイドボタンに内蔵のTouch ID"
  ],
  [
    "ディスプレイ",
    "インナー7.6インチ（Nano-texture仕上げ）・アウター5.4インチ"
  ],
  [
    "サイズ・重量",
    "開いた時の厚さ5.2mm、閉じた時11.3mm、254g"
  ],
  [
    "耐水・防塵",
    "IP68等級（最大水深6メートルで最大30分間）"
  ],
  [
    "同梱物",
    "iPhone、USB-C充電ケーブル（1m）"
  ]
];
const cards2: { t: string; d: string; href?: string }[] = [
  {
    "t": "ネットオフ スマホ買取",
    "d": "容量（256GB・512GB・1TB・2TB）と5段階の状態を選ぶ形式です。「カラーによる買取価格の違いはございません」「最低保証対象」と表示され、キャリアの選択肢はありません。画面のヒビ、パネルの浮き、変形などは減額率60〜80%の区分で、最低保証の対象外です。",
    "href": "/kaitori/netoff/"
  },
  {
    "t": "Apple Trade In",
    "d": "「iPhoneの下取り額」の一覧は、iPhone 17 Pro MaxからiPhone 8 Plusまでの行で構成され、iPhone Duoの行はありませんでした。"
  },
  {
    "t": "にこスマ買取",
    "d": "iPhoneの買取価格一覧に、iPhone Duoの掲載は見当たりませんでした。掲載が始まるまでは、対象かどうかを公式サイトでご確認ください。",
    "href": "/kaitori/nicosuma-kaitori/"
  }
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "モデル番号と容量を控える",
    "d": "「設定」→「一般」→「情報」で確認します。日本のモデル番号はA3719です。ゲオの40件で金額を分けていたのは容量のみのため、容量の申告を間違えないことが最も大切です。"
  },
  {
    "t": "内側と外側の2枚の画面、ヒンジの開閉を確かめる",
    "d": "ネットオフの基準は、画面のキズ・変色・輝度ムラ、パネルの浮き、本体の変形を確認項目としています。iPhone Duoは画面が2枚あるため、開いた状態と閉じた状態の両方で確認しておくと、申告と実物の違いを防げます。"
  },
  {
    "t": "バッテリーの最大容量と外箱を確かめる",
    "d": "ネットオフの基準では、美品・使用感小・キズありの3段階でiPhoneの最大容量85%以上を条件の1つとしており、80%を下回る場合や劣化の表示がある場合は減額率60〜80%（最低保証の対象外）です。箱や充電ケーブルなど新品時の付属品がない場合は、若干の減額とされています。"
  },
  {
    "t": "通信事業者で買った場合は利用制限を確かめる",
    "d": "ネットオフはネットワーク利用制限が「×」の端末を買取の対象外としています。分割払いが残っている場合は、契約先のページでIMEIを入力して判定を確認します。"
  },
  {
    "t": "サインアウトし、eSIMごと消去する",
    "d": "Appleは売却・下取りの前に、バックアップ、iCloudとストアからのサインアウト、「すべてのコンテンツと設定を消去」を行うよう案内しています。eSIMを搭載したデバイスでは、デバイスとeSIMプロファイルを消去する選択肢を選びます。新しい端末への回線の移行を先に済ませておくと、通信が途切れる心配がありません。",
    "href": "/guide/data-shokyo/"
  }
];

const faqs = [
  {
    "q": "当サイトにiPhone Duoの買取価格は掲載されていますか？",
    "a": "本ページには買取店の価格を掲載しておりません。状態で分かれ、日々更新されるためです。iPhone Duoの新品の買取価格は、「大黒屋の買取価格表」に掲載しています。本ページでは、価格の行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "キャリアで買ったiPhone Duoは、金額が下がりますか？",
    "a": "ゲオの検索結果40件では、5つのキャリア区分すべてで、同じ容量なら同じ金額でした（2026年12月3日確認）。ネットワーク利用制限の判定は別に確認されます。"
  },
  {
    "q": "SIMカードを抜く作業は必要ですか？",
    "a": "iPhone Duoは物理的なSIMカードに対応していないため、抜く作業はありません。代わりに、消去の際にeSIMプロファイルも消去する選択肢を選びます。"
  },
  {
    "q": "iPhone DuoはApple Trade Inで下取りできますか？",
    "a": "2026年12月3日に確認したAppleの「iPhoneの下取り額」の一覧には、iPhone Duoの行がありませんでした。対象になるかは、Appleの見積もり画面でご確認ください。"
  }
];

const related = [
  {
    "href": "/iphone/iphone-18/",
    "label": "iPhone 18 Pro・Pro Maxの買取",
    "desc": "容量ごとに異なる未使用と中古の差"
  },
  {
    "href": "/iphone/iphone-17/",
    "label": "iPhone 17の買取",
    "desc": "17・17 Pro・17 Pro Max・17eの見分け方"
  },
  {
    "href": "/iphone/iphone-air/",
    "label": "iPhone Airの買取",
    "desc": "eSIMのみの端末を売る前の手順"
  },
  {
    "href": "/iphone/",
    "label": "iPhoneの買取",
    "desc": "売却前の準備と宅配買取サービスの条件"
  },
  {
    "href": "/iphone/kaitori-kakaku/",
    "label": "iPhoneの買取価格の調べ方",
    "desc": "6社の価格表示と状態ランク・バッテリーの条件"
  },
  {
    "href": "/guide/activation-lock/",
    "label": "アクティベーションロックの解除",
    "desc": "「探す」のオフと遠隔での解除"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  }
];

export default function IphoneDuoPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "iPhoneの買取", path: "/iphone/" },
          { name: "iPhone Duoの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IPHONE DUO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          iPhone Duoの買取｜容量で分かれる価格の行と、折りたたみ端末を売る前の確認
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          iPhone Duoは、2026年発売の折りたたみ式のiPhoneです。本ページでは、Appleの仕様・識別ページと、ゲオ・ネットオフ・にこスマ買取・Apple Trade Inの公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果40件を当サイトで集計した結果を整理しています。買取店の金額は本ページには掲載しておりません。
          iPhone Duoの新品の買取価格は、
          <Link href="/kaitori/daikoku-mobile/" className="text-vermilion underline underline-offset-4">大黒屋の買取価格表</Link>
          に掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの40件では、金額が分かれる条件は容量だけでした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「iPhone Duo」を検索した結果（40件）を当サイトで集計したものです。割合は、未使用の金額に対する中古の上限の割合です。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>容量</th><th>件数</th><th>中古の上限÷未使用</th><th>中古の下限÷上限</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            色（ナイトスカイ・スターホワイト）と、docomo・au/UQ mobile・SoftBank/Y! mobile・楽天モバイル・その他の5区分の違いでは、金額は変わっていませんでした。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">Appleの公式ページで確認できる仕様と見分け方</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            査定の申し込みで必要になる項目を中心に抜き出しています。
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
            出典：<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ネットオフ・Apple・にこスマ買取での扱い</h2>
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
            出典：<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.ti.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ti.label}</a>／<a href={SRC.nico.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nico.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">iPhone Duoを売る前の手順</h2>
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
            出典：<a href={SRC.id.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.id.label}</a>／<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>／<a href={SRC.before.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.before.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">iPhone Duoの買取についてよくある質問</h2>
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
