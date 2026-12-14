import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "下取りに出せない・減額になるケースと選択肢｜画面割れ・残債・ロック・期限";
const DESC =
  "キャリアの下取りには「受付できない状態」と「減額になる状態」が公式に定められています。画面割れ、電源が入らない、水濡れ、ネットワーク利用制限、残債、ロック未解除、返送期限などケース別に各社の公式記載（2026年9月23日確認）を整理し、下取りが使えないときの選択肢をまとめます。";
const PATH = "/guide/shitadori-dekinai/";
const PAGE_DATE = "2026-09-23";
const PAGE_DATE_LABEL = "2026年9月23日";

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
  datePublished: PAGE_DATE,
  dateModified: PAGE_DATE,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

export default function ShitadoriDekinaiGuidePage() {
  const conclusions = [
    "下取りの「不可」と「減額」は異なる扱いです。各社とも、受付自体を行わない状態（不可）と、受け付けたうえで査定区分を下げる状態（減額）を分けて公式に示しています。まず、お持ちの端末がどちらに当たるかを、公式ページの該当箇所で確認してください。",
    "4社に共通して「不可」と読み取れるのは、初期化されていない・各種ロックが解除されていないという状態です。これらは端末を渡す前にご自身で解消できる項目のため、申し込み前に済ませておくことで、不可となる事例の多くを避けられます。",
    "画面割れや筐体の破損は、4社とも「不可」ではなく減額の区分として扱う記載になっています。一方、電源が入らない状態の扱いは社によって異なります。",
    "下取りが使えない状態でも、買取なら受け付けていると公式に記載している業者があります。ただし条件は社ごとに異なり、同じ「画面割れ」でも受け付ける社と受け付けない社があります。",
    "可否の最終判断は各社が行います。このページの内容は公式記載にもとづく整理であり、受付を保証するものではありません。手続き前にキャリア・メーカー・買取店の窓口で確認してください。",
  ];

  const ngRows = [
    {
      label: "NTTドコモ 下取りプログラム",
      value:
        "査定は「良品」「画面割れ品」「機能不良品」の3段階に分けられ、状態によっては受付不可になると案内されています。受付不可品の例として挙げられているのは、初期化されていない／各種ロックが解除されていない／メーカー保証が対象外（改造など）／ネットワーク利用制限がかかっている／基板が断裂している、の5つです。水濡れの明示的な判定基準は公式ページ上では確認できませんでした。",
    },
    {
      label: "au 下取りプログラム",
      value:
        "下取りできない例として、電源が入らない／暗証番号ロック解除とオールリセットが実施されていない／水濡れシールに水濡れ反応がある（メーカー指定箇所を確認）／基盤が見えている状態（見えていなくても液晶面全体が蜘蛛の巣状に割れている状態を含む）／他社からの乗りかえで契約者が所有権を有さない端末、およびネットワーク利用制限されている端末、が公式に列挙されています。",
    },
    {
      label: "ソフトバンク 下取りプログラム",
      value:
        "提供条件書（更新日2026年8月5日）と公式ページに、下取りの申し込みができない症状として、電源が入らない／アクティベーションロックその他の各種ロックが解除されていない／初期化されていない／製造番号（IMEI等）が確認できない／改造等されている、またはメーカー保証の対象外／SIMカードが取り出しできない、が挙げられています。対象機種がネットワーク利用制限の対象になっていないことも適用条件です。",
    },
    {
      label: "楽天モバイル スマホ下取りサービス",
      value:
        "下取り不可となる製品として、下取り対象外の製品／各種ロック（スクリーン、アクティベーション、おサイフケータイを含む）の解除が行われていない製品／刻印がある製品、改造品、盗難紛失品、およびネットワーク利用制限該当品などが公式に示されています。該当する場合は下取り不成立として返送されると案内されています。電源が入らない場合の明示的な取り扱いは公式ページ上では確認できませんでした。",
    },
  ];

  const cases = [
    {
      t: "画面が割れている・筐体が破損している",
      d: "4社とも、受付そのものを断る項目ではなく査定区分を下げる項目として記載しています。ドコモは「画面割れ品」という査定区分を設け、auは画面割れ・背面や側面の明確な溝や割れ・カメラレンズ割れなどに「破損品（画面割れなど）価格」を適用するとしています。ソフトバンクはガラスや筐体の破損・ヒビ割れ・カメラやボタン部分の破損を減額判定の基準として挙げ、楽天モバイルは画面や背面ガラスの割れ、筐体の歪曲・割れ・欠けなどを引き下げ対象としています。ただしauには、基盤が見えている状態、または液晶面全体が蜘蛛の巣状に割れている状態は下取り不可という別の線引きがあります。",
    },
    {
      t: "電源が入らない・起動しない",
      d: "この項目は社によって扱いが異なります。auとソフトバンクは「電源が入らない」を下取りできない状態として明記しています。一方ドコモは、電源が入らないことを受付不可品ではなく「機能不良品」の例として挙げており、減額区分として扱う記載になっています。楽天モバイルの公式ページでは、電源が入らない場合の明示的な取り扱いを確認できませんでした。判断に迷う場合は、申し込む前に各社の窓口で状態を伝えて確認してください。",
    },
    {
      t: "水濡れの疑いがある",
      d: "公式に明示されているのはauで、水濡れシールに水濡れ反応がある端末は下取り不可、メーカー指定箇所を確認すると記載されています。また、郵送した端末に水濡れ反応が見受けられた場合は端末を返却するとしています。ドコモとソフトバンクについては、水濡れに関する明示的な判定基準を公式ページ上で確認できませんでした。楽天モバイルは「液漏れがあるもの」を査定区分の対象として挙げていますが、水濡れという表記そのものは確認できませんでした。",
    },
    {
      t: "ネットワーク利用制限がかかっている",
      d: "ドコモは受付不可品の例に、ソフトバンクは「対象機種がネットワーク利用制限の対象になっていないこと」という適用条件として、楽天モバイルは下取り不可製品として記載しています。auは他社からの乗りかえの場合について、制限されている端末は下取りできないとし、各社のネットワーク利用制限ホームページから確認できると案内しています。状態は端末の製造番号で調べられます。",
    },
    {
      t: "分割払いの残債が残っている",
      d: "残債があること自体を下取り不可と明記している社は、4社の公式ページでは確認できませんでした。ドコモとauはいずれも、分割払いの残高がある場合は引き続き支払いが必要と案内しています。ソフトバンクは「対象機種の査定が完了するまで、お客さまが当社に負担する債務の支払いを怠っていないこと」を適用条件としており、支払いの遅れがあると条件を満たさないことになります。楽天モバイルの公式ページでは残債に関する条件を確認できませんでした。下取りに出しても支払い義務がなくなるわけではない点は共通です。",
    },
    {
      t: "初期化できない・各種ロックが解除できない",
      d: "4社すべてが、初期化されていない端末や各種ロックが解除されていない端末を受け付けないとしています。ドコモは受付不可品の例に両方を挙げ、auは「暗証番号ロック解除とオールリセット」が実施されていないものを下取り不可、ソフトバンクはアクティベーションロックその他の各種ロックの未解除と初期化されていないことを申し込み不可の症状、楽天モバイルはスクリーンロック・アクティベーションロック・おサイフケータイを含む各種ロックの未解除を下取り不可としています。",
    },
    {
      t: "改造・修理跡がある／製造番号が確認できない",
      d: "ドコモは「メーカー保証が対象外（改造など）」を受付不可品の例に挙げ、ソフトバンクは改造（シールの貼付、塗装、刻印、部品交換その他原状を変更する行為を含む）等されていること、またはメーカー保証の対象外であること、製造番号（IMEI等）が確認できないことを申し込み不可としています。楽天モバイルも刻印がある製品・改造品を下取り不可としています。正規サービス以外で修理した端末が該当するかどうかは公式では読み取れないため、各社に確認してください。",
    },
    {
      t: "SIMカードや付属品まわりの不備",
      d: "ソフトバンクは「SIMカードが取り出しできないこと」を申し込み不可の症状として明記しています。auは受付時にメモリーカードやアクセサリー類をすべて利用者自身で外すよう求め、受付後は廃棄すると案内しています。楽天モバイルはSIMを同梱せず本体のみを渡すよう求め、送られたSIMやSDカードは破棄するとしています。ドコモは、装着しないと操作できない付属品は本体と合わせて返却が必要で、返却がない場合は機能不良品扱いになるとしています。",
    },
    {
      t: "対象機種一覧にない・購入履歴の条件を満たさない",
      d: "下取りは、端末の状態が良くても対象から外れることがあります。ドコモは機種変更・契約変更の場合、自回線の機種購入履歴に登録されており、かつ対象機種の記載がある機種のみ申し込めるとしています。楽天モバイルも「下取り対象製品一覧に無い製品はお申し込みいただけません」と明記しています。また各社とも、購入1台につき下取りは1台までという制限があります。複数台をまとめて手放したい場合や対象一覧にない端末は、下取り以外の方法を検討することになります。",
    },
    {
      t: "返送期限を過ぎた・機種購入を伴わない",
      d: "郵送で下取りに出す場合、期限を過ぎると申し込みが取り消されます。auは回収キット到着後8日以内の返送、ソフトバンクは申し込みから14日以内にキットを受領し、受領後14日以内に指定の場所へ到達することを条件としています。楽天モバイルは申し込み日から14日以内に配達員に渡すこととされ、超過した場合は価格の変更または下取り不可として返却されることがあるとしています。ドコモの返送期限の日数明記は公式ページ上では確認できませんでした。なお、ドコモ・au・ソフトバンクの下取りはいずれも新しい端末の購入が前提です。",
    },
  ];

  const options = [
    {
      t: "解消できる原因なら、先に解消してから申し込む",
      d: "初期化されていない、各種ロックが解除されていない、SIMカードやメモリーカードが入ったままといった状態は、端末を渡す前にご自身で解消できます。下取りの不可条件の多くを占めるため、これらを解消するだけで結果が変わることがあります。手順は端末の種類ごとに異なるため、当サイトのデータ消去ガイドとアクティベーションロックのガイドを確認してください。",
    },
    {
      t: "下取りの減額区分で受けるか、買取の査定と比べる",
      d: "画面割れなどで減額区分になる場合、下取りを続けるか、買取店の査定と比べるかの二択になります。下取りは還元がポイントや購入代金からの割引であるのに対し、買取は現金です。評価の基準も異なるため、どちらが適しているかは両方を比較したうえで判断してください。仕組みの違いは下取りと買取の比較ページで整理しています。",
    },
    {
      t: "下取り対象外の状態でも受け付ける買取店を探す",
      d: "掲載社の公式サイトには、画面割れや故障、電源が入らない端末も買取対象と明記している社があります。ただし受け付ける範囲は社ごとに異なり、同じ「故障」でも対象外としている社の方が多い項目もあります。次の章で、当サイトの掲載社データに根拠がある記載に限り、確認日を記載して掲載しています。",
    },
    {
      t: "売却以外の方法（回収・リサイクル・返却）も検討する",
      d: "値段が付かない状態の端末は、売却以外の方法を検討することになります。自治体の小型家電リサイクルの回収、メーカーやキャリアの回収窓口、買取店の無償引き取りなどが一般的な選択肢ですが、受け付ける品目や方法は地域や窓口ごとに異なるため、各窓口で確認してください。なお、一定期間後に端末を返却すると残りの支払いが不要になるタイプのプログラムは返却が前提の契約です。auは対象プログラムで購入した機種を下取りに出すと特典が受けられなくなると案内し、ソフトバンクは該当プログラムとの併用不可、楽天モバイルは対象プログラム加入中の製品を対象外としています。判断は契約先に問い合わせてください。",
    },
  ];

  const kaitoriRows = [
    {
      label: "画面割れ・外装の破損",
      value:
        "ゲオの買取は、画面の傷・欠け、画面焼け・液漏れ、背面の傷やヘコミ、カメラレンズの傷があるiPhoneも買取対象と記載しています（確認日2026年12月9日）。イオシス買取は画面割れ・破損品を「Dランク（難あり・軽度）」「ジャンク（難あり・重度）」として買取対象としています（確認日2026年12月5日）。にこスマ買取は「Bグレード／本体割れ品」の区分を設けています（確認日2026年12月10日）。エコリングは画面割れ・型落ち・付属品なしも買取可能としています（確認日2026年12月9日）。一方、ドスパラ中古買取などは破損や動作不良のあるものを買取不可としています。ネットオフは電源が入らないものを買取不可とし、割れ・欠け・ヒビ・動作不良のあるものは「減額率 60～80 %」のランクで査定するとしています（2026年12月7日確認）。",
    },
    {
      label: "電源が入らない・起動しない",
      value:
        "にこスマ買取は「Cグレード／機能不良品」に電源が入らない端末を含め、刻印または同社の検査ツールでIMEIが確認できれば買取可能としています（確認日2026年12月10日）。ゲオの買取は故障・電源不良・著しい破損などを「ジャンク品」として買取中と記載しています（確認日2026年12月9日）。パソコンについては、パソコン買取.comが起動しない・電源が入らない状態も買取対象と公式に掲載し（確認日2026年10月22日）、Mac買取ネットが故障品（ジャンク品）の買取を案内しています（確認日2026年12月8日）。逆に、パソコン工房買取は電源が入らないものを一切取扱不可、イオシス買取は充電または起動ができないものを買取不可としています。",
    },
    {
      label: "水濡れ・水没",
      value:
        "携帯市場は公式Q&Aで「水濡れしたケータイも買取できます」と記載しています（確認日2026年12月2日）。にこスマ買取は水濡れを「Cグレード／機能不良品」の区分に含め（確認日2026年12月10日）、Mac買取ネットは水没も故障品買取の対象としています（確認日2026年12月8日）。一方、大黒屋 携帯買取館は水没した端末は基本的に買取を行っていないとし（確認日2026年10月23日）、モバイル一番も水濡れシール反応がある場合を買取不可としています（確認日2026年10月22日）。同じ症状でも、社によって扱いが大きく異なる例です。",
    },
    {
      label: "ネットワーク利用制限の判定が○以外",
      value:
        "イオシス買取は判定について「○＝買取可能、△＝減額で買取または一部買取不可、ー＝減額で買取、×＝買取不可」と公式に区分を示しています（確認日2026年12月5日）。ウリドキは「△」「×」判定でも査定可能な査定士が多く在籍していると記載しています（確認日2026年12月1日）。なお、掲載社の多くは「×」判定を買取不可としています。",
    },
    {
      label: "分割払いの残債が残っている",
      value:
        "セカンドストリートは、完済と利用継続の保証、使用不能時の全額返金、損害賠償金の支払いに同意した場合のみ申し込み可能としています（確認日2026年9月22日）。ウリドキは「買取店によりますが買取が可能」と記載しています（確認日2026年12月1日）。一方、ドスパラ中古買取とハードオフ宅配買取はローンや割賦が残っている品物を対象外、買取ルデヤは残債のある品物を買取不可としています。同意して売却する場合は、後に利用制限がかかった際の負担が売主に生じる仕組みである点を必ずご確認ください。",
    },
    {
      label: "アクティベーションロック・初期化ができない",
      value:
        "この状態は、買取でも不可としている社が大半です。掲載社データの中で例外的な記載があるのはにこスマ買取で、アクティベーションロックがかかっていた場合は「Cグレード」での買取か、キャンセル（返送、送料は同社負担）を選べるとしています（確認日2026年12月10日）。それ以外の掲載社は、ロックの解除と初期化を買取の前提条件としています。詳しい解除手順と、解除できないときの考え方はアクティベーションロックのガイドで解説しています。",
    },
  ];

  const checklist = [
    {
      t: "お持ちの端末が「不可」と「減額」のどちらに当たるかを公式で確認する",
      d: "各社の下取りページには、受け付けられない状態と、区分を下げる状態が分けて記載されています。両者を区別せずに判断すると、手続きできる端末の申し込みを見送ったり、送付後に返送されたりすることがあります。",
    },
    {
      t: "ネットワーク利用制限の判定を、送る前に調べておく",
      d: "制限の状態は、端末の製造番号を各キャリアの確認ページに入力すると調べられます。下取りでも買取でも判定が可否を左右するため、最初に確認することをおすすめします。",
    },
    {
      t: "残債の有無と、契約中のプログラムを確認する",
      d: "分割払いが残っているか、返却が前提のプログラムに加入していないかを契約先で確認します。下取りに出しても支払い義務は残るのが各社共通の案内です。",
    },
    {
      t: "初期化・ロック解除・SIMやカードの取り外しを先に済ませる",
      d: "下取りの不可条件で最も多いのがこの項目です。電子証明書の失効手続きなど、初期化の前に行う必要がある手続きを案内している社もあるため、順番にも注意してください。",
    },
    {
      t: "不可だった場合にどう戻ってくるかを確認する",
      d: "条件を満たさない端末が返送されるのか、そのまま処分されるのか、返却の申し出が必要なのかは社ごとに異なります。送る前に、その社の案内をご確認ください。",
    },
  ];

  const cautions = [
    {
      t: "端末が返却されない場合がある",
      d: "ソフトバンクは、良品でないと査定された場合も下取りのキャンセルや機種の返却はできないとしています（申し込み時に減額基準に該当したときの返却を申し出た場合を除く）。ドコモは条件を満たさない場合に契約者住所へ返送するとしたうえで、不達または3か月以内に受け取りがない場合は処分すると案内しています。送る前に、断られたときの扱いまで確認してください。",
    },
    {
      t: "査定のタイミングで条件が変わることがある",
      d: "auは、郵送の受付センターに到着した時点で画面が割れていた場合、申し込み時点の破損品価格が適用されると案内しています。楽天モバイルは、期限内に到着しなかった場合に申し込み時の価格から変更になることがあるとしています。梱包や発送の段階で状態が変わると、結果も変わる点にご留意ください。",
    },
    {
      t: "公式に記載がない項目の扱い",
      d: "このページで公式では確認できなかったとしている項目は、条件がないという意味ではありません。公式ページに記載がない場合でも、窓口では別の判断となる可能性があります。該当しそうな場合は、自己判断せずに各社へ問い合わせてください。",
    },
    {
      t: "条件は変更されることがある",
      d: "各社の下取りプログラムも、掲載社の買取条件も随時変更されます。ソフトバンクの提供条件書では、一部の特典や査定方法の受付終了日が示されていました。このページの記載は確認日時点のものです。手続き前に必ず各社の公式サイトで最新の条件を確認してください。",
    },
  ];

  const faqs = [
    {
      q: "画面が割れていると下取りには出せませんか？",
      a: "画面割れそのものは、4社とも受付不可ではなく査定区分を下げる項目として記載されていました（2026年9月23日に各社公式ページで確認）。ただしauには、基盤が見えている状態や液晶面全体が蜘蛛の巣状に割れている状態は下取り不可という別の線引きがあります。最終的な判定は各社が行うため、状態が重い場合は事前に確認してください。",
    },
    {
      q: "電源が入らない端末はどうすればよいですか？",
      a: "auとソフトバンクは電源が入らない端末を下取りできないと明記しています。ドコモは受付不可品ではなく機能不良品の例として挙げており、楽天モバイルは公式ページ上で明示的な取り扱いを確認できませんでした。買取側では、にこスマ買取が製造番号を確認できれば機能不良品の区分で買取可能とし（確認日2026年12月10日）、ゲオの買取は電源不良を含むジャンク品も買取中としています（確認日2026年12月9日）。詳しくは壊れた端末のページをご覧ください。",
    },
    {
      q: "残債が残っていても下取りに出せますか？",
      a: "4社の公式ページでは、残債があること自体を下取り不可とする記載は確認できませんでした。ドコモとauは、残債がある場合も支払いは継続すると案内しています。ソフトバンクは支払いを怠っていないことを適用条件としているため、遅れがある場合は条件を満たさないことになります。契約状況によって結論が変わるため、契約先に確認してください。",
    },
    {
      q: "ネットワーク利用制限がかかっていると、買取もできませんか？",
      a: "掲載社の多くは「×」判定を買取不可としていますが、判定ごとに扱いを分けている社もあります。イオシス買取は判定ごとに買取可否と減額の扱いを公式に区分し（確認日2026年12月5日）、ウリドキは「△」「×」判定でも査定可能な査定士が在籍していると記載しています（確認日2026年12月1日）。可否は端末ごとの判断です。",
    },
    {
      q: "アクティベーションロックが解除できない場合はどうなりますか？",
      a: "4社の下取りはいずれも各種ロックの解除を必須としています。買取側でも大半の掲載社が解除を前提条件としており、掲載社データの中で例外的な記載があるのはにこスマ買取（ロックがかかっていた場合は機能不良品の区分で買取か、送料同社負担でのキャンセルを選択／確認日2026年12月10日）です。解除の手順と、解除できないときの考え方はアクティベーションロックのガイドで解説しています。",
    },
    {
      q: "下取りも買取も断られた端末は、どこに出せばよいですか？",
      a: "自治体の小型家電リサイクルの回収、メーカーやキャリアの回収窓口、買取店の無償引き取りなどが一般的な選択肢ですが、受け付ける品目や方法は地域や窓口によって異なります。可否を断定できないため、お住まいの自治体やメーカー・キャリアの窓口で確認してください。どの方法でも、手放す前にデータ消去を済ませておくことは共通です。",
    },
  ];

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "下取りに出せない・減額になるケースと選択肢", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TRADE-IN REJECTED</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          下取りに出せない・減額になるケースと、その場合の選択肢
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          下取りの申し込みで判断に迷いやすいのは、画面が割れている、電源が入らない、分割払いが残っている、ロックが解除できないといった場合です。各社の下取りプログラムには、受け付けられない状態と、受け付けたうえで査定区分を下げる状態が、それぞれ公式に定められています。このページでは大手4社の公式ページの条件をケース別に整理し、下取りが利用できない場合の選択肢を、掲載社データに根拠のある記載に限り、確認日を記載してまとめます。金額や還元額は扱いません。
        </p>
        <p className="mt-4 text-xs text-steel-500">
          キャリア各社の記載は{PAGE_DATE_LABEL}に各社公式サイトで確認したものです。掲載社の記載には、各社の確認日を本文に記載しています。条件は変更されることがあるため、手続き前に必ず公式サイトで最新の情報をご確認ください。
        </p>

        {/* 結論先出し */}
        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">下取りの「不可」と「減額」の違いと買取という選択肢</h2>
          <ul className="mt-4 space-y-3">
            {conclusions.map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        {/* 各社の不可条件 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">各社が「下取りできない」としている状態</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            まず、受付そのものができない条件を社ごとに示します。以下はいずれも各社の公式ページ（ソフトバンクは提供条件書を含む）に記載されている内容を、{PAGE_DATE_LABEL}時点で確認して整理したものです。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {ngRows.map((r) => (
                  <tr key={r.label}>
                    <th className="w-40 md:w-56">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 出典：ドコモ 下取りプログラム公式ページ、au 下取りプログラム公式ページおよび郵送での下取りページ、ソフトバンク 下取りプログラム公式ページおよび提供条件書（更新日2026年8月5日）、楽天モバイル スマホ下取りサービス公式ページ。いずれも{PAGE_DATE_LABEL}確認。
          </p>
        </section>

        {/* ケース別 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">ケース別の「不可」と「減額」の違い</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            同じ症状でも、社によって不可となるか減額となるかが異なります。主な状態ごとに、各社の公式記載を整理します。
          </p>
          <div className="space-y-4">
            {cases.map((c, i) => (
              <div key={c.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.t}
                </h3>
                <p className="mt-3 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-3xl text-[13px] leading-loose text-steel-600">
            壊れた端末そのものの売り方は
            <Link href="/situation/kowareta/" className="text-vermilion underline underline-offset-4">
              壊れた・起動しない端末のページ
            </Link>
            、ロックの解除手順は
            <Link href="/guide/activation-lock/" className="text-vermilion underline underline-offset-4">
              アクティベーションロックのガイド
            </Link>
            、初期化の手順は
            <Link href="/guide/data-shokyo/" className="text-vermilion underline underline-offset-4">
              データ消去のガイド
            </Link>
            で解説しています。
          </p>
        </section>

        {/* 選択肢 */}
        <section className="mt-14">
          <h2 className="section-title mb-6">下取りが利用できない場合の選択肢</h2>
          <div className="space-y-5">
            {options.map((s, i) => (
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
        </section>

        {/* 買取側の受付状況 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">下取りの対象外でも買取を受け付けている掲載社</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            以下は、当サイトの掲載社データに公式記載として根拠があるものに限って掲載しています。社名を挙げていない状態・社については、受け付けていないという意味ではなく、当サイトで確認できた記載がないという意味です。可否と条件は端末ごとの判断になるため、申し込む前に各社へ確認してください。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {kaitoriRows.map((r) => (
                  <tr key={r.label}>
                    <th className="w-40 md:w-56">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 出典：各社公式サイト。確認日は本文に記載のとおりで、当サイトの掲載社データに記録しています。各社の詳細は
            <Link href="/compare/" className="text-vermilion underline underline-offset-4">統一比較表</Link>
            と各社ページをご覧ください。
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/compare/" className="btn-primary">掲載社の条件を比較表で見る</Link>
            <Link href="/shindan/" className="btn-ghost">売り方診断で確認する</Link>
          </div>
        </section>

        {/* チェックリスト */}
        <section className="mt-14">
          <h2 className="section-title mb-6">申し込む前に確認する5項目</h2>
          <div className="space-y-4">
            {checklist.map((c, i) => (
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
        </section>

        {/* 注意点 */}
        <section className="mt-14">
          <h2 className="section-title mb-6">見落としやすい注意点</h2>
          <div className="space-y-4">
            {cautions.map((c) => (
              <div key={c.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{c.t}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-14">
          <h2 className="section-title mb-6">下取りできないケースでよくある質問</h2>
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
              <Link href="/guide/akarom/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">赤ロムのスマホは買取できるか</span>
                <span className="mt-1 block text-xs text-steel-500">ネットワーク利用制限「×」「△」の買取店ごとの扱い</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/shitadori-hikaku/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">下取りと買取はどちらが得か</span>
                <span className="mt-1 block text-xs text-steel-500">還元のかたちと仕組みの違いを比較</span>
              </Link>
            </li>
            <li>
              <Link href="/situation/kowareta/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">壊れた・起動しない端末を売る</span>
                <span className="mt-1 block text-xs text-steel-500">画面割れ・水没・起動不良の売り方</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/activation-lock/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">アクティベーションロックの解除</span>
                <span className="mt-1 block text-xs text-steel-500">下取りも買取も前提条件になる手続き</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/data-shokyo/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">売る前のデータ消去・初期化</span>
                <span className="mt-1 block text-xs text-steel-500">端末の種類別の手順</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/takuhai-nagare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">宅配買取の流れと梱包方法</span>
                <span className="mt-1 block text-xs text-steel-500">減額・キャンセル・返送の扱いも確認</span>
              </Link>
            </li>
            <li>
              <Link href="/compare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">掲載社の統一比較表</span>
                <span className="mt-1 block text-xs text-steel-500">故障品の扱い・本人確認・入金までを同じ基準で比較</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/shitadori-nagare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">下取りの申し込みから完了までの流れ</span>
                <span className="mt-1 block text-xs text-steel-500">店頭とオンライン（郵送）の違い・期限</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/carrier-shitadori/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">キャリア下取りの仕組みと条件</span>
                <span className="mt-1 block text-xs text-steel-500">ドコモ・au・ソフトバンク・楽天モバイルを同じ項目で整理</span>
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </>
  );
}
