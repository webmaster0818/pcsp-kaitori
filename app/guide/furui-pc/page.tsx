import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DosparaStopNote from "@/components/DosparaStopNote";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "古いパソコンの買取｜年式・OSの条件を5社の公式ページで比較（第8世代・Windows 10以降・製造後7年）【2026年12月15日確認】";
const DESC =
  "古いパソコンを買い取る条件を、ドスパラ・パソコン工房・ハードオフ・PC WRAP・パソコン買取.comの公式ページで比較しました。CPUの世代やOSの調べ方、条件から外れた場合の窓口も整理しています（2026年12月15日確認）。";
const PATH = "/guide/furui-pc/";
const CHECKED = "2026年12月15日";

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
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC: Record<string, { label: string; url: string }> = {
  "dos": {
    "label": "ドスパラ「中古買取」（買取対象商品について）",
    "url": "https://www.dospara.co.jp/used-buy.html"
  },
  "kou": {
    "label": "パソコン工房買取（買取商品一覧・店舗での買取）",
    "url": "https://www.pc-koubou.jp/kaitori/re/"
  },
  "hfaq": {
    "label": "ハードオフグループ「よくあるご質問」",
    "url": "https://www.hardoff.co.jp/faq/"
  },
  "hall": {
    "label": "ハードオフグループ「買取品目」",
    "url": "https://www.hardoff.co.jp/sell/all-items/"
  },
  "wrap": {
    "label": "PC WRAP「買取」（よくある質問）",
    "url": "https://purchase.pcwrap.com/"
  },
  "pas": {
    "label": "パソコン買取.com トップページ（買取・引取できるもの）",
    "url": "https://www.pasokai.com/"
  },
  "w10": {
    "label": "Microsoft サポート「Windows 10サポートは 2025 年 10 月 14 日に終了しました」",
    "url": "https://support.microsoft.com/ja-jp/windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025"
  },
  "mark": {
    "label": "パソコン3R推進協会「PCリサイクルマークについて」",
    "url": "https://www.pc3r.jp/home/pcrecycle_mark.html"
  }
};

type Table = { head: string[]; rows: string[][] };
type Card = { t: string; d: string; href?: string };
type Sec = { h: string; paras?: string[]; table?: Table; cards?: Card[]; numbered?: boolean; after?: string[]; src: string[] };

const sections: Sec[] = [
  {
    "h": "5社の「古さ」の条件",
    "table": {
      "head": [
        "買取店",
        "年式・OSの条件",
        "動かないパソコン",
        "売り方"
      ],
      "rows": [
        [
          "ドスパラ",
          "Windows 11に対応している商品（Intel 第8世代以降のCPU搭載）",
          "対象外（電源が入らない、映像が出ないなど）",
          "宅配・店頭"
        ],
        [
          "パソコン工房",
          "WindowsはWindows 10以降、AppleはmacOS 12以降の搭載機種",
          "対象外（正常動作しないもの、電源が入らないもの）",
          "宅配・店頭"
        ],
        [
          "ハードオフ",
          "オーディオ製品以外は基本的に製造後7年以内",
          "ジャンクは店頭買取のみ。状態や種別により買取できない場合がある",
          "店頭・オファー・出張・宅配"
        ],
        [
          "PC WRAP",
          "古い機種・非メーカー品も対象と回答",
          "故障しているパソコンも対象と回答",
          "宅配のみ"
        ],
        [
          "パソコン買取.com",
          "種類を問わず対応。発売から3年以上のものは「0円で処分できます」と記載",
          "起動しない・電源が入らないものも対象",
          "宅配・持込・出張"
        ]
      ]
    },
    "after": [
      "年式を条件にしている店と、年式を問わない店に分かれます。年式を問わない店でも、金額がつくとは限りません。パソコン買取.comのように、古い機種は引き取りが主になると読める記載もあるため、申し込む前に見積もりで確かめます。"
    ],
    "src": [
      "dos",
      "kou",
      "hfaq",
      "hall",
      "wrap",
      "pas"
    ]
  },
  {
    "h": "使っているパソコンがどの条件に当てはまるか調べる",
    "numbered": true,
    "paras": [
      "買取店の条件は、CPUの世代、OS、製造年の3つで書かれています。動くうちに次の3点を控えておくと、どの店に申し込めるかを判断できます。"
    ],
    "cards": [
      {
        "t": "CPUの世代を見る",
        "d": "「Ctrl」「Shift」「Esc」を同時に押してタスクマネージャーを開き、「パフォーマンス」でCPUの型番を確かめます。ドスパラは、型番の数字の右から4桁目が7以前のもの（例：Core i5-7600）を第7世代以前として対象外にしています。"
      },
      {
        "t": "Windowsのバージョンを見る",
        "d": "「設定」の「システム」にある「バージョン情報」で確認します。パソコン工房の対象はWindows 10以降の搭載機種です。"
      },
      {
        "t": "製造年を見る",
        "d": "本体の底面や背面のラベル、保証書などで確かめます。ハードオフは、年式により独自のルールを設けているとして、店舗への問い合わせを案内しています。"
      },
      {
        "t": "電源が入るか、画面が映るかを見る",
        "d": "起動しない場合は、ドスパラとパソコン工房では対象外です。故障品も対象とする店か、処分の窓口を選びます。",
        "href": "/situation/kowareta/"
      }
    ],
    "src": [
      "dos",
      "kou",
      "hfaq"
    ]
  },
  {
    "h": "Windows 10・第7世代以前のパソコンの選択肢",
    "paras": [
      "Windows 10は2025年10月14日にサポートが終了しました。Windows 11に更新できないパソコンは、Windows 11への対応を条件とする店では対象外になります。"
    ],
    "table": {
      "head": [
        "パソコンの状態",
        "ドスパラ",
        "パソコン工房",
        "PC WRAP・パソコン買取.com"
      ],
      "rows": [
        [
          "第8世代以降・正常に動く",
          "対象",
          "対象（Windows 10以降）",
          "対象"
        ],
        [
          "第7世代以前・Windows 10で正常に動く",
          "対象外",
          "OSの条件には当てはまる",
          "対象"
        ],
        [
          "Windows 8.1以前のまま動く",
          "対象外（第7世代以前の場合）",
          "対象外",
          "対象"
        ],
        [
          "起動しない",
          "対象外",
          "対象外",
          "対象"
        ]
      ]
    },
    "after": [
      "各社の記載を当サイトで状態別に当てはめた表です。パソコン工房には「商材ごとに定められた取り扱い基準に満たないもの」「低単価・消耗品」は取り扱えないという条件もあるため、OSの条件に当てはまっても買い取られない場合があります。"
    ],
    "src": [
      "dos",
      "kou",
      "w10",
      "wrap",
      "pas"
    ]
  },
  {
    "h": "売る前に外すもの・そろえるもの",
    "numbered": true,
    "cards": [
      {
        "t": "データをバックアップして初期化する",
        "d": "パソコンの中のデータは、申し込む前に自分で保存し、初期化します。サインインし直してパスワードがかかった状態にすると、査定できない場合があります。",
        "href": "/guide/data-shokyo/"
      },
      {
        "t": "ACアダプターなどの付属品をそろえる",
        "d": "パソコン工房は、付属品がないため動作に支障をきたすものを取り扱えない商品に挙げています。古い機種ほど純正のACアダプターを別に用意しにくいため、先に探しておきます。"
      },
      {
        "t": "ローンの残りを確かめる",
        "d": "パソコン工房は、購入時のローン残債が残っているものを取り扱えない商品としています。"
      }
    ],
    "src": [
      "kou"
    ]
  },
  {
    "h": "どの条件にも当てはまらない場合",
    "paras": [
      "古い機種も対象とするPC WRAPやパソコン買取.comに見積もりを依頼するか、メーカーの回収に出します。2003年10月以降に販売された家庭向けパソコンでPCリサイクルマークが付いていれば、メーカーが新たな料金なしで回収します。詳しくは「パソコンの処分方法」のページで説明しています。"
    ],
    "cards": [
      {
        "t": "パソコンの処分方法",
        "d": "PCリサイクルマークの有無による費用の違いと、小型家電回収の窓口です。",
        "href": "/guide/pc-shobun/"
      }
    ],
    "src": [
      "wrap",
      "pas",
      "mark"
    ]
  }
];

const faqs = [
  {
    "q": "何年前のパソコンまで売れますか？",
    "a": "店によります。ハードオフは基本的に製造後7年以内、ドスパラはIntel 第8世代以降のCPUが条件です。PC WRAPとパソコン買取.comは、年式の上限を記載していません（2026年12月15日確認）。"
  },
  {
    "q": "Windows 7や8のパソコンは買い取ってもらえますか？",
    "a": "パソコン工房の対象はWindows 10以降の搭載機種です。古い機種も対象と回答しているPC WRAPや、種類を問わないと記載しているパソコン買取.comに見積もりを依頼する方法があります。"
  },
  {
    "q": "壊れた古いパソコンも売れますか？",
    "a": "PC WRAPとパソコン買取.comは、故障しているパソコンも対象と記載しています。ハードオフはジャンクを店頭買取で受け付けていますが、状態や種別により買い取れない場合があります。"
  },
  {
    "q": "当サイトに古いパソコンの買取価格は掲載されていますか？",
    "a": "本ページには掲載しておりません。機種・構成・状態で変わるためです。各社の見積もりでご確認ください。"
  }
];

const related = [
  {
    "href": "/guide/pc-mochikomi/",
    "label": "パソコンの持ち込み買取",
    "desc": "予約の要否・本人確認書類・査定時間"
  },
  {
    "href": "/guide/pc-jumyou/",
    "label": "パソコンの寿命と買い替えの目安",
    "desc": "平均使用年数7.7年とOS・修理部品の期限"
  },
  {
    "href": "/guide/pc-shobun/",
    "label": "パソコンの処分方法",
    "desc": "メーカーの無償回収と小型家電回収の窓口"
  },
  {
    "href": "/situation/kowareta/",
    "label": "壊れた・起動しない端末の売り方",
    "desc": "起動しないPCのデータリスクと処分先"
  },
  {
    "href": "/kaitori/pcwrap/",
    "label": "PC WRAP",
    "desc": "宅配買取の条件"
  },
  {
    "href": "/kaitori/pasokai/",
    "label": "パソコン買取.com",
    "desc": "宅配・持込・出張の条件"
  },
  {
    "href": "/pc/",
    "label": "Windows PC・ノートPCの買取",
    "desc": "掲載サービスの条件と売却前の判断"
  },
  {
    "href": "/mac/",
    "label": "Macの買取",
    "desc": "Mac製品の買取の窓口"
  }
];

function Cards({ items, numbered }: { items: Card[]; numbered?: boolean }) {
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

function Src({ keys }: { keys: string[] }) {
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

function TableBox({ t }: { t: Table }) {
  return (
    <div className="mt-4 overflow-x-auto border border-chalk-line">
      <table className="spec-table">
        <thead>
          <tr>{t.head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {t.rows.map((r) => (
            <tr key={r.join("|")}>
              <th>{r[0]}</th>
              {r.slice(1).map((c, i) => <td key={i}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Body({ s }: { s: Sec }) {
  return (
    <>
      {(s.paras ?? []).map((t) => (
        <p key={t} className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">{t}</p>
      ))}
      {s.table ? <TableBox t={s.table} /> : null}
      {s.cards ? <Cards items={s.cards} numbered={s.numbered} /> : null}
      {(s.after ?? []).map((t) => (
        <p key={t} className="mt-3 max-w-3xl text-sm leading-loose text-steel-800">{t}</p>
      ))}
      <Src keys={s.src} />
    </>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "古いパソコンの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OLD PC</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          古いパソコンの買取｜年式・OSの条件は店ごとに違います（5社の公式の記載）
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          {"古いパソコンを買い取るかどうかは、店によって基準が異なります。ドスパラはIntel 第8世代以降のCPU、パソコン工房はWindows 10以降の搭載機種、ハードオフは基本的に製造後7年以内を条件としています。一方、PC WRAPとパソコン買取.comは、古い機種や故障したパソコンも対象と記載しています。本ページは、5社の公式ページを2026年12月15日に開いて確認した内容です。買取の金額は機種と状態で変わるため掲載しておりません。"}
        </p>
        <DosparaStopNote />

        {sections.map((s, i) =>
          i === 0 ? (
            <section key={s.h} className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
              <h2 className="font-display text-lg text-steel-900">{s.h}</h2>
              <Body s={s} />
            </section>
          ) : (
            <section key={s.h} className="mt-14">
              <h2 className="section-title mb-2">{s.h}</h2>
              <Body s={s} />
            </section>
          ),
        )}

        <section className="mt-14">
          <h2 className="section-title mb-6">古いパソコンの買取についてよくある質問</h2>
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
