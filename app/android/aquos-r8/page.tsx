import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "AQUOS R8・R8 proの買取｜型番5つの価格の行とAndroid 16対応【2026年12月4日確認】";
const DESC =
  "AQUOS R8とR8 proは、ゲオの価格一覧11件で、ドコモ版のAQUOS R8（SH-52D）だけが低い金額でした。5つの型番の見分け方、SH-52D・SH-51Dの修理受付とAndroid 16対応、ネットオフ・にこスマ買取の条件を整理しています（2026年12月4日確認）。";
const PATH = "/android/aquos-r8/";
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
  "geo": {
    "label": "ゲオ「AQUOS R8」の買取価格の検索結果",
    "url": "https://buymobile.geo-online.co.jp/mitsumori/?search1=AQUOS+R8"
  },
  "net": {
    "label": "ネットオフ「AQUOS R8 pro 買取」",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/aquosr8/aquosr8pro.html"
  },
  "nl": {
    "label": "ネットオフ「AQUOS 買取」の機種一覧",
    "url": "https://www.netoff.co.jp/mobilebuy/smartphone/aquos/"
  },
  "ni": {
    "label": "にこスマ買取「AQUOS R8の買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-r8"
  },
  "np": {
    "label": "にこスマ買取「AQUOS R8 proの買取価格一覧」",
    "url": "https://www.nicosuma.com/sell/smartphone/aquos/aquos-r8-pro"
  },
  "crit": {
    "label": "ネットオフ「買取基準と減額目安」",
    "url": "https://www.netoff.co.jp/mobilebuy/criteria/"
  },
  "dcm": {
    "label": "NTTドコモ「AQUOS R8 SH-52D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh52d/"
  },
  "spec": {
    "label": "NTTドコモ「AQUOS R8 SH-52D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh52d/spec.html"
  },
  "upd": {
    "label": "NTTドコモ「AQUOS R8 SH-52D 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh52d/"
  },
  "dcmp": {
    "label": "NTTドコモ「AQUOS R8 pro SH-51D サポート情報」",
    "url": "https://www.docomo.ne.jp/support/product/sh51d/"
  },
  "specp": {
    "label": "NTTドコモ「AQUOS R8 pro SH-51D サービス・機能とスペック」",
    "url": "https://www.docomo.ne.jp/support/product/sh51d/spec.html"
  },
  "updp": {
    "label": "NTTドコモ「AQUOS R8 pro SH-51D 製品アップデート情報」",
    "url": "https://www.docomo.ne.jp/support/product_update/sh51d/"
  }
};

const rows0: string[][] = [
  [
    "AQUOS R8 docomo",
    "SH-52D",
    "2件（2色）。11件の中で最も低い"
  ],
  [
    "AQUOS R8 楽天モバイル",
    "SH-R80",
    "2件（2色）"
  ],
  [
    "AQUOS R8 SIMフリー",
    "SH-R80",
    "4件（2色 × 通常版／mineo版）。楽天モバイル版と同じ"
  ],
  [
    "AQUOS R8 pro docomo",
    "SH-51D",
    "1件。SIMフリー版AQUOS R8と同じ"
  ],
  [
    "AQUOS R8 pro SoftBank",
    "A301SH",
    "1件。同上"
  ],
  [
    "AQUOS R8 pro SIMフリー",
    "SH-R80P",
    "1件。同上"
  ]
];
const cards1: { t: string; d: string; href?: string }[] = [
  {
    "t": "にこスマ買取",
    "d": "AQUOS R8とAQUOS R8 proは別のページで、どちらも256GBの1行です。AQUOS R8 proのほうが高い金額でした。A（良品）・B（本体割れ品）・C（機能不良品）の3グレードがあり、両機種ともBはAの30%、CはAの10%でした（当サイトで計算）。「キャリア（NTTドコモ、au、ソフトバンクなど）による金額の変更はありません」と明記され、付属品の有無でも金額は変わらないため本体のみで送るよう案内されています。",
    "href": "/kaitori/nicosuma-kaitori/"
  },
  {
    "t": "ネットオフ スマホ買取",
    "d": "AQUOS R8 proのページがあり、docomoとSoftBankの256GBから選ぶ形式です。掲載されている平均買取価格は2つとも同じでした。AQUOSの機種一覧には、proの付かないAQUOS R8のページへのリンクはありませんでした。",
    "href": "/kaitori/netoff/"
  }
];
const rows2: string[][] = [
  [
    "発売日",
    "2023年8月10日",
    "2023年7月20日"
  ],
  [
    "修理受付",
    "2029年4月末で終了予定",
    "2029年5月末で終了予定"
  ],
  [
    "OSバージョンアップ",
    "Android 16対応（2026年3月11日提供開始）",
    "Android 16対応（2026年3月11日提供開始）"
  ],
  [
    "その後の更新",
    "最新の掲載は2026年3月11日のAndroid 16対応",
    "2026年12月3日に品質改善（セキュリティパッチレベル2026年10月）"
  ],
  [
    "メモリ",
    "RAM 8GB／ROM 256GB",
    "RAM 12GB／ROM 256GB"
  ],
  [
    "画面・重量",
    "6.39インチ・約179g",
    "約6.6インチ・約203g"
  ],
  [
    "バッテリー",
    "4570mAh",
    "5000mAh"
  ],
  [
    "ワイヤレス充電（Qi）",
    "非対応",
    "対応"
  ],
  [
    "外部メモリ",
    "microSDXC 最大1TB",
    "microSDXC 最大1TB"
  ],
  [
    "SIM",
    "nanoSIM／eSIM",
    "nanoSIM／eSIM"
  ],
  [
    "FeliCa",
    "対応",
    "対応"
  ]
];
const cards3: { t: string; d: string; href?: string }[] = [
  {
    "t": "型番を確かめる",
    "d": "SH-52D・SH-R80・SH-51D・A301SH・SH-R80Pのどれかを端末情報で確認します。ゲオではSH-52DとSH-R80で金額が分かれていました。"
  },
  {
    "t": "SIMカード・microSDカードを抜き、eSIMの回線を移す",
    "d": "SH-52D・SH-51DはどちらもmicroSDカードとeSIMに対応しています。eSIMを使っている場合は、初期化の前に回線を移します。"
  },
  {
    "t": "おサイフケータイの残高・サービスを移す",
    "d": "ネットオフは、おサイフケータイのメモリが残っている端末を買取の対象外としています。交通系ICや電子マネーの機種変更手続きを、初期化の前に済ませます。",
    "href": "/guide/osaifu-keitai/"
  },
  {
    "t": "Googleアカウントを削除してから初期化する",
    "d": "ネットオフは、初期化されていない端末と、各種アカウントやパスワードのロックが設定された端末を買取の対象外としています。",
    "href": "/guide/google-account-android/"
  }
];

const faqs = [
  {
    "q": "当サイトにAQUOS R8の買取価格は掲載されていますか？",
    "a": "買取店の価格は掲載しておりません。状態で分かれ、日々更新されるためです。本ページでは、型番による行の分かれ方と、各社の公式の条件を整理しています。"
  },
  {
    "q": "AQUOS R8とAQUOS R8 proの金額は違いますか？",
    "a": "にこスマ買取ではAQUOS R8 proのほうが高い金額でした。ゲオではAQUOS R8 proとSH-R80（SIMフリー・楽天モバイルのAQUOS R8）が同じ金額で、ドコモ版のSH-52Dが低い金額でした（2026年12月4日確認）。"
  },
  {
    "q": "AQUOS R8の修理はいつまで受け付けていますか？",
    "a": "NTTドコモは、SH-52Dが2029年4月末、SH-51Dが2029年5月末で修理受付を終了する予定としています。"
  },
  {
    "q": "画面が割れたAQUOS R8も売れますか？",
    "a": "にこスマ買取では、ネットワーク利用制限が「×」でなければ、本体割れはBグレード、機能不良はCグレードとして金額が表示されています。"
  }
];

const related = [
  { href: "/android/aquos-r7/", label: "AQUOS R7の買取", desc: "ドコモ版SH-52Cの修理受付の期限とR6・R8との違い" },
  { href: "/android/aquos-r9/", label: "AQUOS R9の買取", desc: "3つの型番6件が同額の価格の行とR9 proとの違い" },
  {
    "href": "/android/aquos-sense8/",
    "label": "AQUOS sense8の買取",
    "desc": "3つの型番の価格の行"
  },
  {
    "href": "/android/aquos-sense9/",
    "label": "AQUOS sense9の買取",
    "desc": "4つの型番と容量・修理受付の終了予定"
  },
  {
    "href": "/android/",
    "label": "Androidスマホの買取",
    "desc": "メーカーごとの準備と宅配買取サービスの条件"
  },
  {
    "href": "/android/kaitori-kakaku/",
    "label": "スマホの買取価格の調べ方",
    "desc": "Androidを含む4社の価格表示と減額の条件"
  },
  {
    "href": "/guide/google-account-android/",
    "label": "Googleアカウントの削除",
    "desc": "Androidを初期化する前の手順"
  },
  {
    "href": "/guide/osaifu-keitai/",
    "label": "おサイフケータイ・電子マネーの移行手順",
    "desc": "初期化前に済ませる手続き"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "故障品の売り方と処分先"
  }
];

export default function AquosR8Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "Androidスマホの買取", path: "/android/" },
          { name: "AQUOS R8の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AQUOS R8</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          AQUOS R8・R8 proの買取｜型番の見分け方と、売る前に確かめる項目
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          AQUOS R8とAQUOS R8 proは、どちらも2023年に発売された256GBの機種です。買取店の一覧では別の機種として扱われ、AQUOS R8には販路による違いもありました。本ページでは、NTTドコモ、ゲオ、ネットオフ、にこスマ買取の公式ページを{CHECKED}に開いて確認した内容と、ゲオの検索結果11件を当サイトで集計した結果を整理しています。AQUOS R8の買取店の金額は当サイトでは掲載しておりません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">ゲオの11件では、ドコモ版AQUOS R8（SH-52D）だけが別の金額でした</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            ゲオで「AQUOS R8」を検索した結果（11件）を当サイトで集計したものです。容量はすべて256GBです。
          </p>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種・区分</th><th>型番</th><th>件数と金額の分かれ方</th></tr>
              </thead>
              <tbody>
                {rows0.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            SH-52Dの金額はSH-R80の88%で、AQUOS R8 proは3つの型番とも、SH-R80と同じ金額でした。中古の上限は未使用の約90.9%、中古の下限は上限の80%です。ゲオでは、AQUOS R8とproの差よりも、AQUOS R8の型番による差が表れています。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">にこスマ買取とネットオフの価格の示し方</h2>
          <div className="mt-4 space-y-4">
            {cards1.map((c, i) => (
              <div key={i} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  {c.href ? <Link href={c.href} className="hover:text-vermilion">{c.t}</Link> : c.t}
                </h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.ni.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.ni.label}</a>／<a href={SRC.np.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.np.label}</a>／<a href={SRC.net.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.net.label}</a>／<a href={SRC.nl.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.nl.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">NTTドコモの公式ページで確認できるSH-52DとSH-51Dの違い</h2>
          <div className="mt-4 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>AQUOS R8 SH-52D</th><th>AQUOS R8 pro SH-51D</th></tr>
              </thead>
              <tbody>
                {rows2.map((r) => (
                  <tr key={r.join("|")}>
                    <th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">
            proの付くほうが先に発売され、修理受付の終了予定もproのほうが1か月後です。外見で迷う場合は、ワイヤレス充電の有無と重量が手がかりになりますが、申し込みの際は端末情報の型番をご確認ください。
          </p>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href={SRC.dcm.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcm.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.upd.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.upd.label}</a>／<a href={SRC.dcmp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.dcmp.label}</a>／<a href={SRC.specp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.specp.label}</a>／<a href={SRC.updp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.updp.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">AQUOS R8を売る前の手順</h2>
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
            出典：<a href={SRC.geo.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.geo.label}</a>／<a href={SRC.spec.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.spec.label}</a>／<a href={SRC.specp.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.specp.label}</a>／<a href={SRC.crit.url} className="underline" rel="nofollow noopener" target="_blank">{SRC.crit.label}</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-6">AQUOS R8の買取についてよくある質問</h2>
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
