import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { getCompany } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR, PUBLISHED_DATE, jaDate } from "@/lib/site";

const TITLE = "画面割れスマホ・壊れたパソコンは売れる？買取店9社の可否を故障の種類別に比較【2026年12月】";
const DESC =
  "画面割れのスマホや起動しないパソコンを買い取る店と、断る店を、公式サイトの記載で比較しました。携帯市場とゲオは電源が入らないスマホも対象で、エコリングは電源が入ることが条件です。データ消去と「探す」の解除、売れない場合の処分方法も説明します。";
const PATH = "/situation/kowareta/";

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
  datePublished: PUBLISHED_DATE,
  dateModified: "2026-12-17",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

/** 故障の種類ごとの可否（data/companies.json の broken の要約）。確認日は companies.json から取る */
const PHONE_ROWS: [string, ...string[]][] = [
  ["keitai-ichiba", "買取可", "買取可（壊れたものもすべて対象）", "買取可"],
  ["geo-kaitori", "買取可（iPhone）", "ジャンク品として買取可", "記載を確認できず"],
  ["daikoku-mobile", "iPhoneは基本的に買取可。故障したAndroidは不可", "通電しないものは不可", "基本的に不可"],
  ["eco-ring", "買取可", "不可（電源が入ることが条件）", "基本的に不可"],
  ["furuichi", "店頭は減額、または値段がつかない場合あり。宅配は大きな破損が不可", "宅配は不可", "宅配は不可"],
  ["hardoff", "大きなキズ・破損は不可", "不可", "宅配は水没シールににじみがあるものが不可"],
  ["dospara-kaitori", "不可", "不可", "記載を確認できず"],
];
const PC_ROWS: [string, ...string[]][] = [
  ["pasokai", "買取可（電源が入らない、フリーズするなども対象）", "画面が表示しないものも買取可"],
  ["pcwrap", "買取可（故障したパソコンも対象）", "記載を確認できず"],
  ["hardoff", "宅配は動作不良品が不可", "店頭は液晶画面の割れが不可"],
  ["dospara-kaitori", "不可（電源が入らない・映像が出ないなど）", "ノートパソコンの画面の破損は不可"],
];

function BrokenTable({ head, rows }: { head: string[]; rows: [string, ...string[]][] }) {
  return (
    <div className="overflow-x-auto border border-chalk-line">
      <table className="spec-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([slug, ...cells]) => {
            const c = getCompany(slug);
            return (
              <tr key={slug}>
                <th scope="row" className="w-32 md:w-44">
                  <Link href={`/kaitori/${slug}/`} className="underline underline-offset-4 hover:text-vermilion">{c.name}</Link>
                </th>
                {cells.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
                <td>{jaDate(c.confirmed_date)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function KowaretaSituationPage() {
  const conclusions = [
    "故障の状態は一様ではありません。画面割れ・バッテリー劣化・水没・起動不可・ボタン不良・背面割れは、査定での扱いがそれぞれ異なります。",
    "起動しない端末でも、部品取りや再生（リファービッシュ）の用途で買取対象になる場合があるとされています。まず、故障品の受け付けを明記している業者かどうかをご確認ください。",
    "起動する端末は、送る前に必ずデータ消去と「探す」（アクティベーションロック）の解除を済ませます。起動しない端末は、iCloud.comやGoogleアカウントの管理画面など、別の端末から遠隔で削除・解除する方法があります。",
    "買取不可と判断された場合でも、自治体の小型家電回収やメーカー・キャリアの回収など、処分のための制度が一般に用意されています。",
  ];

  const kindRows = [
    {
      label: "画面割れ",
      value:
        "ガラスのひび・タッチ操作の可否・表示の欠けや液漏れの有無で区別されるのが一般的です。表示とタッチが正常であれば軽微な傷として扱われ、表示不良を伴うと修理前提の扱いになりやすいとされています。",
    },
    {
      label: "バッテリー劣化",
      value:
        "電池の最大容量や膨張の有無が確認されます。膨張している端末は安全面から受け付けを制限する業者もあるため、事前に受付条件の確認が必要です。",
    },
    {
      label: "水没",
      value:
        "端末内部の液体侵入インジケータで判定されることが多く、現在は動作していても「水没歴あり」として扱われるのが一般的です。時間が経過してから不具合が生じることがあるため、査定では慎重に確認されます。",
    },
    {
      label: "起動しない",
      value:
        "電源が入らない・ロゴで止まる・充電に反応しないなど原因は様々です。動作確認ができないため、部品取り・再生用途として受け付けるかどうかは、業者の方針によって異なります。",
    },
    {
      label: "ボタン不良・端子不良",
      value:
        "電源ボタン・音量ボタン・ホームボタン・充電端子・イヤホン端子などの不具合です。主要機能への影響度で判断されるのが一般的で、基本動作に支障がなければ軽微な減点にとどまることもあるとされています。",
    },
    {
      label: "背面割れ・筐体の変形",
      value:
        "背面ガラスの割れ、フレームの歪み、ヒンジの破損（ノートPC）など外装の損傷です。内部の動作に問題がなければ外装ランクの扱いになることが多いものの、変形が大きい場合は内部への影響も疑われます。",
    },
  ];

  const beforeSteps = [
    {
      t: "起動する端末のデータ消去と「探す」の解除",
      d: "画面割れやバッテリー劣化のある端末でも、起動する場合は通常の端末と同じくデータの初期化とアクティベーションロック（iPhoneの「探す」、Androidのデバイス保護）の解除が必要です。ロックが残ったままでは業者側で再利用できないため、買取不可や減額の原因になるとされています。手順は、データ消去ガイドとアクティベーションロックの解説ページでご説明しています。",
    },
    {
      t: "画面が映らない・タッチが効かない場合の代替操作",
      d: "画面が割れてタッチできない場合でも、PCに接続して初期化する方法や、外部キーボード・マウスを接続して操作する方法が用意されています。iPhoneはPC上のiTunesやFinderから、AndroidはメーカーのPC向けツールやリカバリーモードから初期化できる場合があります。機種ごとの手順は、メーカーの公式サポート情報でご確認ください。",
    },
    {
      t: "起動しない端末のアカウント側からの遠隔削除",
      d: "電源が入らない端末は本体から初期化できません。その場合は、別の端末やPCからiCloud.comの「探す」（デバイスを探す）にサインインし、対象端末を「消去」し「アカウントから削除」する方法が一般に案内されています。Androidは「デバイスを探す」からのリモート消去とアカウントからの削除、Windows PCはMicrosoftアカウントのデバイス一覧からの削除が相当します。オフラインの端末は、次にインターネットに接続した時点で消去が実行される扱いです。",
    },
    {
      t: "SIMカード・SDカードの取り出し",
      d: "壊れた端末は、付属品の確認が漏れやすくなります。SIMカードやmicroSDカードは本体と別に管理し、送付前に必ず取り出します。SDカードには写真や連絡先のバックアップが残っていることも多いため、取り出し忘れは情報の流出につながります。",
    },
    {
      t: "故障の状況の正確な申告",
      d: "水没歴や起動しない状態を申告せずに送ると、査定後に条件が変わったり、返送の手間が発生したりします。申込フォームに故障内容の記入欄がある業者では、症状・発生時期・修理歴を記入しておくと、査定と受け付けの可否が早く決まります。",
    },
  ];

  const dataRisk = [
    {
      t: "起動しない端末に残るデータ",
      d: "電源が入らない原因が画面やバッテリー、基板の一部にある場合、ストレージ自体は無事なことがあります。修理や部品交換で起動すればデータはそのまま読める状態のため、起動しない端末でも「データが入っている端末」として扱う考え方が一般的です。",
    },
    {
      t: "暗号化の有無による違い",
      d: "近年のiPhoneやAndroidはストレージが標準で暗号化されており、パスコードなしで内容を取り出すことは難しいとされています。一方、古いWindows PCなどでBitLockerや同等の暗号化を有効にしていない場合、ストレージを取り出して別のPCに接続すれば読める可能性があります。特にPCの場合は、遠隔削除ができない点も含めて慎重な判断が必要です。",
    },
    {
      t: "業者のデータ消去ポリシーの確認",
      d: "起動しない端末を受け付ける業者は、受け入れ後に物理破壊やソフトウェア消去を行うと案内していることが一般的です。ただし方法や証明の有無は業者ごとに異なります。「消去します」という記載だけでなく、方式・タイミング・証明書の発行可否まで記載されているかをご確認ください。",
    },
    {
      t: "リスクを許容できない場合のストレージの取り外し・処分",
      d: "ノートPCやデスクトップPCの場合、ストレージ（SSD・HDD）をご自身で取り外して手元に残し、本体だけを売却・処分する選択肢もあります。取り外した状態で受け付けるかどうかは業者によるため、事前に確認が必要です。不安が残る場合は、売却ではなく、ご自身で物理破壊してから処分する方法もあります。",
    },
  ];

  const disposal = [
    {
      t: "自治体の小型家電回収",
      d: "小型家電リサイクル法に基づき、多くの自治体が公共施設やスーパーなどに回収ボックスを設置しています。対象品目や投入口のサイズは自治体ごとに決められているため、お住まいの自治体の案内をご確認ください。回収に出す前にデータ消去が必要な点は、買取に出す場合と同様です。",
    },
    {
      t: "携帯電話会社（キャリア）ショップの回収",
      d: "携帯電話会社の店舗では、メーカーや契約先を問わず使用済み携帯電話・スマホを回収する取り組みが一般に行われています。店頭で端末に穴を開けるなどの破壊処理をしてから回収するケースもあるとされており、データの心配がある場合の選択肢の一つです。",
    },
    {
      t: "メーカーの回収・リサイクルプログラム",
      d: "PCについては、メーカーが自社製品の回収を受け付ける制度（PCリサイクル）があります。PCリサイクルマークが付いている家庭向けPCは、メーカーへの申し込みで回収される仕組みが一般的です。マークがない古いPCは費用がかかる場合があります。スマホやタブレットもメーカーが独自の回収プログラムを設けていることがあります。",
    },
    {
      t: "ジャンク品として受け付ける業者",
      d: "動作しない端末を「ジャンク」として一律の条件で受け付ける業者もあります。金額は動作品と比べて限定的になるのが通例ですが、処分費用をかけずに手放せる点が利点です。受付条件（機種の範囲・付属品・台数）は業者の案内でご確認ください。",
    },
  ];

  const selectPoints = [
    {
      t: "故障品・起動不可の受け付けが明記されているか",
      d: "「どんな状態でも」といった表現だけでなく、画面割れ・水没・起動不可・バッテリー膨張のそれぞれについて受け付け可否が記載されているかを確認します。膨張バッテリーは輸送上の理由で受け付けない業者もあります。当サイトの比較表では各社の公式サイトで確認できた「画面割れ・故障・起動不可の扱い」を掲載しています。",
    },
    {
      t: "査定後にキャンセルした場合の返送料",
      d: "壊れた端末は査定額が想定と異なることが多く、キャンセルの可能性が動作品より高くなります。キャンセル時の返送料が無料か有料か、買取不可と判断された端末が返送されるのか処分されるのかを、申込前に規約でご確認ください。",
    },
    {
      t: "データ消去ポリシーと証明の有無",
      d: "起動しない端末はご自身で消去を完了できないため、業者側のデータ消去の方式が判断材料になります。消去方法の記載、消去証明書や消去完了通知の有無、消去までの期間などが公式サイトで確認できるかをご確認ください。",
    },
    {
      t: "宅配買取の梱包と輸送の条件",
      d: "画面が割れた端末はガラス片が散る可能性があるため、袋に入れてから緩衝材で包むなどの配慮が必要です。バッテリーが膨張した端末は航空輸送に制限があるとされており、業者が指定する発送方法に従う必要があります。梱包キットの有無や指定の配送方法も確認項目です。",
    },
  ];

  const checklist = [
    "故障の種類（画面割れ・バッテリー・水没・起動不可・ボタン・背面）を把握し、症状をメモした",
    "起動する端末はバックアップを取り、初期化と「探す」（アクティベーションロック）解除を完了した",
    "起動しない端末は別の端末からiCloud.com等にサインインし、遠隔消去とアカウントからの削除を実行した",
    "SIMカード・SDカードを取り出し、手元に保管した",
    "PCの場合、ストレージの暗号化状態を確認し、必要ならストレージを取り外す判断をした",
    "業者の公式サイトで故障品の受付条件・返送料・データ消去ポリシーを読んだ",
    "申込フォームに故障内容・水没歴・修理歴を正確に記入した",
    "本人確認書類（運転免許証など）の準備をした",
    "梱包用にガラス片対策と緩衝材を用意し、膨張バッテリーの端末は業者指定の方法で発送することを確認した",
    "買取不可の場合の処分先（自治体回収・キャリア回収・メーカー回収）を候補として把握した",
  ];

  const faqs = [
    {
      q: "画面が割れているスマホでも買い取ってもらえますか？",
      a: "買い取る店があります。携帯市場は壊れたものもすべて、エコリングは画面割れのスマホを買い取ると公式サイトに記載し、ゲオは画面に傷や欠けのあるiPhoneを買取対象としています。ドスパラは画面割れのスマホを買取対象外としています。表示不良やタッチ不良を伴う場合は修理前提の扱いになり、受け付け可否や条件が業者ごとに分かれます。故障品の受け付けを明記している業者に、症状を正確に申告して査定を依頼してください。",
    },
    {
      q: "電源が入らないPCやスマホは売れますか？",
      a: "動作確認ができないため通常の査定とは別枠になりますが、部品取りや再生の用途で受け付ける業者はあるとされています。ただし、業者の方針によっては買取不可となる場合もあります。送る前に、別の端末からアカウント側で遠隔消去・アカウントからの削除を済ませ、PCはストレージの暗号化状態を確認したうえで判断してください。",
    },
    {
      q: "起動しない端末の「探す」（アクティベーションロック）はどう解除しますか？",
      a: "別の端末やPCからiCloud.comにサインインし、「探す」（デバイスを探す）で対象端末を選んで消去と「アカウントから削除」を行う方法が一般に案内されています。Androidの場合はGoogleアカウントの「デバイスを探す」からリモート消去とアカウントからの削除を行います。オフラインの端末は、次回インターネットに接続した時点で処理される扱いです。詳細はアクティベーションロックの解説ページを参照してください。",
    },
    {
      q: "水没したけれど今は普通に動いています。申告は必要ですか？",
      a: "申告するのが原則です。端末内部の液体侵入インジケータで水没歴は判定されることが多く、申告がないまま査定で判明すると条件の変更や返送につながります。現在は動作していても後から不具合が生じることがあるため、査定では慎重に扱われます。",
    },
    {
      q: "買取不可と言われた端末はどう処分すればよいですか？",
      a: "自治体の小型家電回収ボックス、携帯電話会社の店頭回収、メーカーのPCリサイクル制度など、処分のための制度が一般に用意されています。対象品目や手続きは、それぞれの案内でご確認ください。いずれの場合もデータ消去は売却時と同様に必要です。",
    },
    {
      q: "バッテリーが膨らんでいる端末は宅配で送れますか？",
      a: "膨張したバッテリーは輸送上の制限があるとされており、受け付けない業者や、指定の梱包・配送方法を求める業者があります。無理に送らず、事前に業者へ症状を伝えて指示を受けるか、店頭持ち込みや自治体・キャリアの回収など別の手段を検討してください。",
    },
  ];

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "壊れた・起動しないスマホやPCの売り方", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">BROKEN DEVICES</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          画面割れスマホ・壊れたパソコンは売れる？故障の種類別に見る買取店の可否
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          画面割れのスマホも、電源が入らないスマホやパソコンも、買い取る店があります。ただし、断る店も多く、画面割れ・起動しない・水濡れのどれに当たるかで売れる店が変わります。本ページでは、故障の種類ごとの査定での一般的な扱い、売る前に行うべきデータ消去と「探す」の解除、起動しない端末のデータリスクの考え方、買取不可の場合の処分先、故障品を受け付ける業者を選ぶ際の確認事項を、一般知識としてご説明します。
        </p>

        {/* 冒頭の要点 */}
        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">故障した端末の買取と処分の選択肢</h2>
          <ul className="mt-4 space-y-3">
            {conclusions.map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        {/* 買取店の可否 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">画面割れ・起動しないスマホを買い取る店、断る店</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            掲載サービスのうち、故障の種類ごとの扱いを公式サイトに記載している7社を比較しました。アクティベーションロックの解除と初期化は、売る前に済ませてください。
          </p>
          <BrokenTable head={["買取店", "画面割れ", "電源が入らない", "水濡れ・水没", "確認日"]} rows={PHONE_ROWS} />
          <h2 className="section-title mb-5 mt-12">壊れたパソコンを買い取る店、断る店</h2>
          <BrokenTable head={["買取店", "起動しない", "画面の割れ・破損", "確認日"]} rows={PC_ROWS} />
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：各社公式サイト（確認日は表に記載）。「記載を確認できず」は、公式サイトで可否を確認できなかった項目です。売れる場合でも、故障の程度によって金額がつかないことがあります。
          </p>
        </section>

        {/* 故障の種類 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">故障の種類と査定での一般的な扱い</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            買取の査定では「動作」「外装」「付属品」を分けて確認するのが一般的です。同じ故障でも、動作に影響するかどうかで扱いが大きく変わります。故障の種類ごとに、一般的な確認の観点を以下に掲載します。金額の目安は業者・機種・時期で異なるため、ここでは扱いません。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {kindRows.map((r) => (
                  <tr key={r.label}>
                    <th className="w-40 md:w-56">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 上記は一般的な査定観点の整理です。個別の端末の扱いは各業者の受付条件・査定基準に従います。部品取り・再生用途で受け付けるかどうかは業者の方針によって異なります。
          </p>
        </section>

        {/* 売る前にできること */}
        <section className="mt-14">
          <h2 className="section-title mb-6">売る前にできること（データ消去と「探す」解除）</h2>
          <div className="space-y-5">
            {beforeSteps.map((s, i) => (
              <div key={s.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.t}
                </h3>
                <p className="mt-3 text-[13px] leading-loose text-steel-700">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/guide/data-shokyo/" className="btn-primary">データ消去の手順を見る</Link>
            <Link href="/guide/activation-lock/" className="btn-ghost">「探す」解除の手順を見る</Link>
          </div>
        </section>

        {/* データリスク */}
        <section className="mt-14">
          <h2 className="section-title mb-6">起動しない端末のデータリスクの考え方</h2>
          <div className="space-y-4">
            {dataRisk.map((c) => (
              <div key={c.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{c.t}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 処分先 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">ジャンク扱い・買取不可の場合の処分先</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            買取で値が付かない場合や、受け付け自体を断られた場合でも、処分の方法は一般ごみに限られません。処分のために一般に用意されている制度をご説明します。いずれの場合も、データ消去はご自身で済ませてから出すことが原則です。
          </p>
          <div className="space-y-5">
            {disposal.map((s, i) => (
              <div key={s.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.t}
                </h3>
                <p className="mt-3 text-[13px] leading-loose text-steel-700">{s.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 回収制度の対象品目・費用・手続きは自治体・事業者ごとに異なります。利用前に各案内で最新の条件をご確認ください。
          </p>
        </section>

        {/* 業者選び */}
        <section className="mt-14">
          <h2 className="section-title mb-2">故障品を売る際の業者選びで確認する条件</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            壊れた端末では、動作品以上に「受付の可否」「キャンセル時の扱い」「データの扱い」の3点が重要になります。公式サイトで確認すべき項目を以下に掲載します。
          </p>
          <div className="space-y-4">
            {selectPoints.map((c) => (
              <div key={c.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{c.t}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/compare/" className="btn-primary">故障品の扱いを比較表で見る</Link>
            <Link href="/shindan/" className="btn-ghost">売り方診断で確認する</Link>
          </div>
        </section>

        {/* チェックリスト */}
        <section className="mt-14">
          <h2 className="section-title mb-6">壊れた端末を売る前のチェックリスト</h2>
          <div className="border border-chalk-line bg-chalk-card p-5">
            <ul className="space-y-3">
              {checklist.map((c) => (
                <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                  <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-14">
          <h2 className="section-title mb-6">壊れた端末の買取でよくある質問</h2>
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

        {/* 関連リンク */}
        <section className="mt-14">
          <h2 className="section-title mb-6">関連ページ</h2>
          <ul className="grid gap-3 text-sm md:grid-cols-2">
            <li>
              <Link href="/guide/sumaho-shobun/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">売れない端末の処分方法</span>
                <span className="mt-1 block text-xs text-steel-500">携帯電話会社のショップでの無料回収と出す前の準備</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/data-shokyo/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">売る前のデータ消去ガイド</span>
                <span className="mt-1 block text-xs text-steel-500">iPhone・Android・Mac・Windowsの初期化手順</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/activation-lock/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">アクティベーションロック（「探す」）の解除</span>
                <span className="mt-1 block text-xs text-steel-500">起動しない端末の遠隔解除を含む手順</span>
              </Link>
            </li>
            <li>
              <Link href="/situation/houjin/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">法人のPC・スマホの一括処分・買取</span>
                <span className="mt-1 block text-xs text-steel-500">データ消去証明と台数対応の確認点</span>
              </Link>
            </li>
            <li>
              <Link href="/compare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">買取業者の統一比較表</span>
                <span className="mt-1 block text-xs text-steel-500">故障品の扱い・返送料・データ消去を同じ基準で比較</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/takuhai-nagare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">宅配買取の流れ</span>
                <span className="mt-1 block text-xs text-steel-500">申込から入金までの一般的な手順</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/honnin-kakunin/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">買取の本人確認について</span>
                <span className="mt-1 block text-xs text-steel-500">古物営業法に基づく確認の一般知識</span>
              </Link>
            </li>
            <li>
              <Link href="/iphone/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">iPhoneの買取</span>
                <span className="mt-1 block text-xs text-steel-500">機種別の売り方と対応業者</span>
              </Link>
            </li>
            <li>
              <Link href="/android/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">Androidスマホの買取</span>
                <span className="mt-1 block text-xs text-steel-500">メーカー別の注意点と対応業者</span>
              </Link>
            </li>
            <li>
              <Link href="/mac/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">Mac・MacBookの買取</span>
                <span className="mt-1 block text-xs text-steel-500">Mac専門業者と初期化の要点</span>
              </Link>
            </li>
            <li>
              <Link href="/pc/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">Windows PC・ノートPCの買取</span>
                <span className="mt-1 block text-xs text-steel-500">ストレージのデータ消去が要点</span>
              </Link>
            </li>
            <li>
              <Link href="/tablet/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">iPad・タブレットの買取</span>
                <span className="mt-1 block text-xs text-steel-500">Wi-Fi・セルラーの違いと注意点</span>
              </Link>
            </li>
            <li>
              <Link href="/shindan/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">売り方診断</span>
                <span className="mt-1 block text-xs text-steel-500">状況に合うカテゴリをルールベースで判定</span>
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </>
  );
}
