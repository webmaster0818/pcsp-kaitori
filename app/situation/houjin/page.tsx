import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { getCompany } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR, PUBLISHED_DATE, jaDate } from "@/lib/site";

const PPC_ROWS: string[][] = [
  ["復元不可能な手段で行わなければならない", "専用のデータ削除ソフトウェアを使うか、記録部分を物理的に壊す"],
  ["削除または廃棄した記録を保存することが重要", "端末の番号・消去した日・方法・担当者を台帳に残す"],
  ["作業を委託する場合は、証明書などで確認することが重要", "買取店や処分業者にデータ消去証明書を出してもらう"],
  ["責任ある立場の者が確認する（手法の例示）", "担当者だけで終えず、管理者が記録と台数を照合する"],
];

/** 法人買取の条件（data/companies.json の houjin の要約）。確認日は companies.json から取る */
const HOUJIN_ROWS: string[][] = [
  ["furuichi", "証明書を無料で発行", "査定料・振込手数料は無料", "共通の宅配フォームでは、適格請求書発行事業者は宅配買取の対象外"],
  ["janpara", "希望すれば証明書を無料で発行（PDFをメールで送付）", "店頭持込・配送・集荷から選ぶ。集荷の費用は売る側が負担", "見積もりの返信は依頼から24時間以内（土日祝・年末年始を除く）。集荷は希望日の4日前までに連絡"],
  ["keitai-ichiba", "携帯電話専用のデータ消去ソフトで消去。証明書は記載を確認できず", "佐川急便が集荷", "担当者の名刺と本人確認書類のコピーを同梱"],
  ["bookoff-mobile", "データ消去の案内あり。証明書は記載を確認できず", "法人専用窓口で相談。店頭では受け付けない", "料金・台数の条件は記載なし"],
  ["daikoku-mobile", "記載を確認できず", "宅配買取。法人口座への支払いが可能", "所定の書類が必要。事前に問い合わせる"],
  ["dospara-kaitori", "記載を確認できず", "大口買取として対応", "商業・法人登記簿謄本または印鑑証明書、担当者の社員証または免許証のコピー、買取依頼書"],
];

const TITLE = "法人携帯・パソコンの処分と買取｜初期化・データ消去証明書の無料発行・必要書類を比較【2026年12月】";
const DESC =
  "法人携帯・業務用パソコンの処分で必要なデータ消去の決まりを、個人情報保護委員会のガイドラインにもとづいて説明します。法人に対応する買取店6社の、データ消去証明書の発行、集荷費用、必要書類の比較と、MDMの解除やリース品の扱いも整理しました。";
const PATH = "/situation/houjin/";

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
  dateModified: "2026-12-30",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

export default function HoujinSituationPage() {
  const conclusions = [
    "法人の端末処分は、「情報漏えい対策」「資産管理・会計処理」「大量台数への対応」の3点で個人の売却と大きく異なります。売却前に、会計担当・情報システム担当と方針を統一することが必要です。",
    "データ消去は、ソフトウェア消去か物理破壊かの方式と、消去証明書（消去報告書）の発行可否を確認します。監査や取引先への説明に証明書が必要になる場合があります。",
    "MDM（モバイルデバイス管理）の登録解除、Apple Business ManagerやGoogleの組織アカウントからの端末の登録解除、Activation Lockの解除は、法人で滞りやすい工程です。管理者権限を持つ担当者が事前に行います。",
    "リース品・レンタル品は所有権が法人にないため売却できません。契約書で所有権と返却条件を確認し、返却・買い取りの手続きを先に済ませます。",
    "法人が売る場合も、買取店は取引担当者の住所・氏名・年齢・職業を確認します（警視庁）。法人の登記事項証明書と、担当者であることを示す委任状などを準備します。",
  ];

  const diffRows = [
    {
      label: "資産管理・会計処理",
      value:
        "業務用端末を固定資産や備品の台帳に登録している場合は、売却の前に台帳と照合します。減価償却が済んでいるか、除却・売却の仕訳をどう処理するか、売却代金の扱いは会計担当・顧問税理士と確認します。台帳から除く手続きと売却の時期を合わせておくと、事後の説明が容易になります。",
    },
    {
      label: "データ消去証明書",
      value:
        "個人の場合はご自身で初期化すれば足りますが、法人では第三者の証明として消去証明書（消去報告書）が求められることがあります。情報セキュリティ方針や取引先との契約、監査対応で必要かどうかを先に確認し、発行できる業者を選びます。",
    },
    {
      label: "台数・出張対応",
      value:
        "数十台から数百台に及ぶ場合、宅配での個別送付は現実的ではありません。まとめて集荷する出張回収、リストによる一括見積、拠点ごとの集荷に対応できるかどうかが業者選びの条件になります。",
    },
    {
      label: "組織アカウントによる管理",
      value:
        "MDMや組織のApple ID・Googleアカウントで管理されている端末は、管理者側で登録解除しないと次の利用者が使えません。個人端末のように本体だけの初期化では不十分な場合があります。",
    },
    {
      label: "契約関係の確認",
      value:
        "リース・レンタルのほか、携帯電話会社の法人契約に付随する端末、補助金で購入した機器など、処分に制約がかかる場合があります。所有権と処分条件を契約書で確認する工程は、個人の売却にはない手続きです。",
    },
    {
      label: "本人確認と書類",
      value:
        "買取店は、法人の取引担当者の住所・氏名・年齢・職業を確認します。法人の登記事項証明書、担当者の本人確認書類、取引を担当していることを示す委任状などを準備し、振込先は法人名義の口座にそろえます。必要な書類は店によって異なります。",
    },
  ];

  const eraseMethods = [
    {
      t: "ソフトウェア消去（データ消去ソフトによる上書き）",
      d: "ストレージ全体に無意味なデータを書き込み、元のデータを復元できない状態にする方式です。SSDについては上書きに加えて機器のコマンドによる消去（Secure Eraseなど）を用いる方法が一般に案内されています。端末を再利用（再販）できるため、買取と組み合わせやすい方式です。消去ソフトの名称・方式・ログの有無を業者に確認します。",
    },
    {
      t: "物理破壊（穴あけ・破砕・磁気消去）",
      d: "ストレージに穴を開ける、破砕する、HDDに強い磁気をかけて読み取り不能にする方式です。再利用はできませんが、消去の確実性を重視する場合に選ばれます。ストレージだけ破壊して本体を売却するという組み合わせを受け付ける業者もあります。磁気消去はSSDには効かないとされている点に注意が必要です。",
    },
    {
      t: "消去証明書（消去報告書）の発行可否",
      d: "消去した端末のシリアル番号・消去方式・実施日・実施者などを記載した証明書を発行できるかどうかは、業者ごとに対応が異なります。発行の有無、費用の有無、記載項目、発行までの期間を事前に確認してください。台帳と照合するため、シリアル番号単位で記載されるかどうかもご確認ください。",
    },
    {
      t: "消去のタイミングと保管",
      d: "端末を引き渡してから消去されるまでの間、どこに保管され、誰がアクセスできるのかも情報漏えい対策の観点では重要です。集荷から消去までの流れと保管方法が、公式サイトや契約書で説明されているかを確認します。社内で先に初期化してから引き渡す運用にすれば、輸送中のリスクを下げられます。",
    },
  ];

  const orgAccount = [
    {
      t: "MDMからの登録解除",
      d: "MDM（モバイルデバイス管理）で管理されている端末は、管理コンソールから該当端末を「登録解除」または「削除」してから初期化します。登録が残ったままだと、初期化後に再びMDMの管理下に戻る（自動登録される）設定になっていることがあり、買取業者側で再利用できません。",
    },
    {
      t: "Apple Business Manager・自動デバイス登録",
      d: "Apple Business Manager（ABM）を使っている会社では、売却する端末の登録が残っていないかを、初期化の前にABMの管理者が確かめます。登録を外す方法と、外した後に元へ戻せるかどうかは、Appleの管理者向けの案内で確認し、台帳と照合してから実行してください。",
    },
    {
      t: "Activation Lock（「探す」）の組織アカウント解除",
      d: "個人のApple IDではなく、管理対象Apple IDや業務用のアカウントで「探す」が有効になっている場合、そのアカウントの持ち主か管理者が解除する必要があります。退職者のアカウントで有効になっている端末は解除が難しくなるため、退職時のオフボーディング手順に「探す」の無効化を含めておくことをおすすめします。",
    },
    {
      t: "Android・Windowsの組織アカウント",
      d: "Android Enterprise（管理対象デバイス）やGoogle Workspaceで管理されている端末はデバイス保護（FRP）の解除と管理からの削除を、Windows PCはAzure AD（Entra ID）やIntuneからの登録解除とBitLockerの回復キーの管理を、それぞれ管理者が行います。組織アカウントが残った端末は次の利用者がセットアップできないため、買取業者から差し戻される原因になります。",
    },
  ];

  const leaseNotes = [
    {
      t: "リース品の所有権",
      d: "リース契約の端末は、使用しているのが自社であっても所有権はリース会社にあります。売却するとリース会社の資産を無断で処分することになるため、契約満了時の返却または再リース、買い取りの手続きを契約書で確認します。買い取りが可能な契約であれば、所有権が移ってから買取に出せます。",
    },
    {
      t: "レンタル品・携帯電話会社の法人契約端末",
      d: "レンタル品も同様に返却が原則です。携帯電話会社の法人契約に付随して支給・割賦購入した端末は、支払い完了前だと売却に制約がかかる場合があります。契約内容と残債の有無を確認してください。",
    },
    {
      t: "補助金・助成金で購入した機器",
      d: "国の補助金で取得し、政令で定める財産にあたる機器は、交付の目的に反して売却などをする前に、大臣などの承認が必要です（補助金適正化法第22条）。対象になる機器と制限の期間は補助金ごとに異なるため、交付元に確認してから売却します。",
    },
  ];

  const flowSteps = [
    {
      t: "問い合わせ・概算見積",
      d: "端末の種類・台数・おおよその年式・状態・所在地を伝えて、対応可否と概算を確認します。法人向けの窓口やフォームを用意している業者では、この段階で消去証明書の発行や出張回収の可否も質問しておきます。",
    },
    {
      t: "端末リストの提出",
      d: "機種名・型番・シリアル番号・状態・付属品を一覧にして提出します。資産台帳から書き出せる場合は、台帳の番号も併記しておくと、後の消去証明書との照合が容易になります。この時点で概算が精査されます。",
    },
    {
      t: "集荷・引き渡し",
      d: "集荷に来てもらうか、宅配で送るかを、台数と業者の対応に合わせて決めます。引き渡し時に台数と内容を双方で確認し、受領書や預り証を受け取ります。輸送中の事故に備えて、事前に社内で初期化しておきます。",
    },
    {
      t: "査定・結果の通知",
      d: "端末ごとの査定結果が一覧で通知されます。リストと照合し、買取対象外となった端末の扱い（返送か処分か、処分費用の有無）を確認します。納得できない場合のキャンセル条件と返送費用の負担も、この段階までに把握しておきます。",
    },
    {
      t: "請求書・振込・消去証明書の受領",
      d: "買取金額の明細と入金を確認します。消去証明書は消去の完了後に発行されるため、受領時期を先に確認しておきます。振込先は法人名義の口座を用意します。警視庁は、宅配での法人取引の例として、同じ法人名義の預貯金口座への振込を挙げています。",
    },
  ];

  const honninPoints = [
    {
      t: "法人取引における本人確認",
      d: "警視庁は、法人が相手の取引では、取引担当者の住所・氏名・年齢・職業を確認しなければならないと説明しています。買取店に対する決まりのため、売る側には担当者の本人確認書類の提出が求められます。",
    },
    {
      t: "求められやすい書類",
      d: "警視庁は、宅配などの非対面の取引の例として、取引担当者の住民票の写し等、法人の登記事項証明書、担当者が法人の取引を担当している旨を記載した委任状等を挙げています。実際の書類は店によって異なるため、申し込みの前に一覧を確認してください。",
    },
    {
      t: "非対面（宅配）取引の場合",
      d: "宅配買取では、免許証などのコピーや住民票の写しを送ってもらうだけでは、買取店の法令違反になると警視庁は説明しています。買取店は、法令で定められた方法で確認します。方法の種類は本人確認のガイドページに掲載しています。",
    },
  ];

  const checklist = [
    "処分対象の端末を資産台帳と照合し、減価償却・除却・売却の処理方針を会計担当・顧問税理士と確認した",
    "リース・レンタル・割賦・補助金取得の端末を除外し、契約書で所有権と処分条件を確認した",
    "情報セキュリティ方針に照らし、消去方式（ソフトウェア消去・物理破壊）と消去証明書の要否を決めた",
    "MDM・Apple Business Manager・Android Enterprise・Intuneなどの管理コンソールから対象端末を登録解除した",
    "Activation Lock（「探す」）とデバイス保護（FRP）を、管理者または該当アカウントの持ち主が解除した",
    "退職者アカウントで有効なロックが残っていないか確認した",
    "社内で初期化を実施し、SIMカード・SDカード・セキュリティキーなどを取り外した",
    "機種・型番・シリアル番号・状態を記載した端末リストを作成した",
    "法人の登記事項証明書と担当者の本人確認書類・権限を示す書類を準備した",
    "業者の公式サイトで、法人対応・出張回収・消去証明書の発行・買取不可端末の処分条件・返送費用を確認した",
    "見積書・請求書・振込先が法人名義でそろっている",
    "消去証明書の受領後にシリアル番号を台帳と照合し、記録を保管する手順を定めた",
  ];

  const faqs = [
    {
      q: "法人携帯は初期化するだけで処分してもよいですか？",
      a: "顧客の連絡先など個人データが入っている端末は、初期化したという担当者の記憶だけでは足りません。個人情報保護委員会のガイドラインは、復元不可能な手段で消すこと、削除や廃棄の記録を保存すること、委託する場合は証明書などで確認することを挙げています。専用ソフトでの消去か物理的な破壊を選び、証明書か作業記録を残してください（2026年12月17日確認）。",
    },
    {
      q: "データ消去証明書を無料で発行する買取店はありますか？",
      a: "掲載サービスでは、古本市場の法人買取とじゃんぱらの法人向け大量買取が、証明書を無料で発行すると公式サイトに記載しています（それぞれ2026年12月5日・10月22日確認）。対象の機種や台数は見積もりのときに確認してください。",
    },
    {
      q: "法人のPCやスマホは個人と同じ買取サービスに出せますか？",
      a: "業者によって異なります。個人向けの宅配買取をそのまま法人にも開放している業者もあれば、法人専用の窓口や出張回収を設けている業者、法人取引は受け付けない業者もあります。台数・消去証明書の要否・出張の有無で条件が変わるため、公式サイトの法人対応の記載を確認したうえで問い合わせてください。当サイトの比較表では、各社の公式サイトで確認できた「法人対応」を掲載しています。",
    },
    {
      q: "データ消去証明書は必ず必要ですか？",
      a: "法令で一律に義務付けられているものではなく、社内の情報セキュリティ方針、取引先との契約、監査対応などで必要になるかどうかが決まります。個人情報や機密情報を扱った端末については、個人情報保護委員会のガイドラインが、消去や廃棄を委託する場合は証明書等で確認することも重要としています。要否は情報システム担当・法務担当とご確認ください。",
    },
    {
      q: "減価償却が終わっていない端末を売却しても問題ありませんか？",
      a: "売却自体は可能ですが、帳簿価額と売却額の差を固定資産売却損益として処理するなど、会計上の手続きが必要になります。処理の方法は法人の会計方針によるため、売却前に会計担当や顧問税理士にご確認ください。除却して処分する場合と売却する場合で処理が異なる点も、あわせてご相談ください。",
    },
    {
      q: "MDMの登録を解除しないまま送ってしまうとどうなりますか？",
      a: "初期化後も端末が組織の管理下に戻る設定になっていることがあります。買い取れるか、返送されるかは店の規定によります。Apple Business Managerを使っている場合は、そちらの登録も確認します。送付前に管理コンソールで登録解除を済ませてください。",
    },
    {
      q: "リースが満了した端末は売却できますか？",
      a: "リース満了後の扱いは契約によります。返却が原則の契約であればリース会社に返却し、再リースや買い取り（所有権の移転）が可能な契約であれば、所有権が自社に移った後に売却できます。契約書とリース会社の案内でご確認ください。",
    },
    {
      q: "担当者個人の本人確認書類も必要ですか？",
      a: "必要です。買取店は、法人が相手の場合も、取引担当者の住所・氏名・年齢・職業を確認します（警視庁、2026年12月29日確認）。法人の登記事項証明書や、担当者であることを示す委任状なども求められる場合があるため、申し込みの前に店の一覧を確認してください。",
    },
    {
      q: "買取不可と判断された端末はどうなりますか？",
      a: "返送されるか、業者側で処分されるかは、業者の規定によります。自社で処分する場合、携帯電話やパソコンは小型家電リサイクル法の対象ですが、家庭とは方法が異なり、企業が責任を持って認定事業者などに引き渡す必要があると環境省は案内しています。事業所から出るリチウムイオン電池は、分別して、処理が可能な産業廃棄物処理業者に委託します（いずれも2026年12月29日確認）。",
    },
  ];

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "法人のPC・スマホの一括処分・買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FOR BUSINESS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          法人携帯・パソコンの処分と買取｜データ消去の決まりと、法人に対応する買取店の比較
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          個人データが入った法人携帯やパソコンを処分するときは、復元できない方法でデータを消し、消した記録を残します。個人情報保護委員会のガイドラインに定められた決まりです。ほかに、個人の売却と異なる確認事項として、資産台帳と会計処理、情報漏えい対策としてのデータ消去と証明書、MDMや組織アカウントの解除、リース品の扱い、古物営業法上の本人確認です。本ページでは、法人の端末処分・買取の確認事項と流れをご説明します。個別の会計・法務の判断は、担当部署や専門家へのご確認を前提としてください。
        </p>

        {/* 冒頭の要点 */}
        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">法人の端末処分で事前に確認する事項</h2>
          <ul className="mt-4 space-y-3">
            {conclusions.map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        {/* 処分の決まり */}
        <section className="mt-14">
          <h2 className="section-title mb-2">法人携帯・パソコンを処分するときのデータ消去の決まり</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            個人情報保護委員会「個人情報の保護に関する法律についてのガイドライン（通則編）」の「個人データの削除及び機器、電子媒体等の廃棄」に書かれている内容を、法人携帯の処分に当てはめて整理しました。顧客の連絡先やメールが入った端末は、この対象になります。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th scope="col">ガイドラインの記載</th>
                  <th scope="col">端末の処分ですること</th>
                </tr>
              </thead>
              <tbody>
                {PPC_ROWS.map((r) => (
                  <tr key={r[0]}>
                    <td>{r[0]}</td>
                    <td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href="https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/" className="underline" rel="nofollow noopener" target="_blank">個人情報保護委員会「個人情報の保護に関する法律についてのガイドライン（通則編）」</a>（令和8年6月一部改正・2026年12月29日確認）。右の列は当サイトの整理です。
          </p>
        </section>

        {/* 法人対応の買取店 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">法人の買取に対応する店の条件</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            掲載サービスのうち、法人の買取窓口や条件を公式サイトに載せている主な6社です。料金や最低台数を公開していない店もあるため、台数・機種・データ消去証明書の要否を伝えて見積もりを取ります。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  {["買取店", "データ消去・証明書", "受け渡し・費用", "必要なもの・注意", "確認日"].map((h) => (
                    <th key={h} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HOUJIN_ROWS.map(([slug, ...cells]) => {
                  const c = getCompany(slug);
                  return (
                    <tr key={slug}>
                      <th scope="row" className="w-32 md:w-40">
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
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：各社公式サイト（確認日は表に記載）。「記載を確認できず」は、無料や不要という意味ではありません。リコマースは法人名義では利用できません。
          </p>
        </section>

        {/* 個別テーマの解説ページ */}
        <section className="mt-14">
          <h2 className="section-title mb-2">テーマ別の詳しい解説</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            本ページでは、法人の端末処分の全体像をご説明します。特に対応が滞りやすい3つのテーマについては、確認事項と進め方を個別のページで詳しく解説しています。
          </p>
          <ul className="grid gap-3 text-sm md:grid-cols-3">
            <li>
              <Link href="/situation/houjin/data-shokyo-shomeisho/" className="block h-full border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">法人の端末処分とデータ消去証明書</span>
                <span className="mt-1 block text-xs leading-loose text-steel-500">証明書が求められる理由、記載項目、依頼前の確認事項、台帳との照合方法</span>
              </Link>
            </li>
            <li>
              <Link href="/situation/houjin/lease-shisan-chui/" className="block h-full border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">リース品・資産計上した端末を手放す際の注意点</span>
                <span className="mt-1 block text-xs leading-loose text-steel-500">所有権での仕分け、残債の確認、固定資産台帳と社内決裁の順番</span>
              </Link>
            </li>
            <li>
              <Link href="/situation/houjin/jugyoin-tanmatsu-kaishu/" className="block h-full border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">従業員の業務端末を回収する際の進め方</span>
                <span className="mt-1 block text-xs leading-loose text-steel-500">回収漏れ、私物混在の切り分け、MDM・組織アカウント解除の順番</span>
              </Link>
            </li>
          </ul>
        </section>

        {/* 個人との違い */}
        <section className="mt-14">
          <h2 className="section-title mb-2">法人の端末処分における個人との違い</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            端末を初期化して送るという基本は、個人の場合と同じです。違いは、「会社の資産として記録がある」「会社の情報が保存されている」「台数が多い」「担当者が代理で取引する」という4点から生じます。項目ごとに以下に掲載します。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {diffRows.map((r) => (
                  <tr key={r.label}>
                    <th className="w-40 md:w-56">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 会計処理・税務上の扱いは法人ごとの会計方針によります。会計担当・顧問税理士にご確認ください。
          </p>
        </section>

        {/* データ消去 */}
        <section className="mt-14">
          <h2 className="section-title mb-6">情報漏えい対策としてのデータ消去と証明書</h2>
          <div className="space-y-5">
            {eraseMethods.map((s, i) => (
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
          <p className="mt-4 max-w-3xl text-sm leading-loose text-steel-600">
            証明書に記載されることが多い項目、依頼前に業者へ確認すべき事項、受領した証明書と資産台帳の照合方法は、
            <Link href="/situation/houjin/data-shokyo-shomeisho/" className="text-vermilion underline underline-offset-4">法人の端末処分とデータ消去証明書</Link>
            のページで詳しく解説しています。
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/guide/data-shokyo/" className="btn-primary">端末ごとの初期化手順を見る</Link>
            <Link href="/compare/" className="btn-ghost">データ消去の扱いを比較表で見る</Link>
          </div>
        </section>

        {/* 組織アカウント */}
        <section className="mt-14">
          <h2 className="section-title mb-6">MDM・組織アカウント・Activation Lockの解除</h2>
          <div className="space-y-4">
            {orgAccount.map((c) => (
              <div key={c.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{c.t}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 各管理サービスの操作手順は提供元の公式ドキュメントに従ってください。「探す」の個人向け解除手順は<Link href="/guide/activation-lock/" className="text-vermilion underline underline-offset-4">アクティベーションロックの解説ページ</Link>でご説明しています。
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-loose text-steel-600">
            従業員から端末を回収する場面では、回収・登録解除・初期化を進める順番が要点となります。私物との切り分けや回収漏れへの対処を含めて、
            <Link href="/situation/houjin/jugyoin-tanmatsu-kaishu/" className="text-vermilion underline underline-offset-4">従業員の業務端末を回収する際の進め方</Link>
            でご説明しています。
          </p>
        </section>

        {/* リース・レンタル */}
        <section className="mt-14">
          <h2 className="section-title mb-6">リース品・レンタル品の扱い</h2>
          <div className="space-y-4">
            {leaseNotes.map((c) => (
              <div key={c.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{c.t}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            補助金で取得した機器についての出典：<a href="https://www.mhlw.go.jp/topics/2020/12/dl/tpr021228-1a.pdf" className="underline" rel="nofollow noopener" target="_blank">厚生労働省「厚生労働省所管一般会計補助金等に係る財産処分について」（PDF）</a>（2026年12月30日確認・当サイトで要約）。ほかの省庁や自治体の補助金は、それぞれの決まりを確認してください。
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-loose text-steel-600">
            所有権による仕分け方法、契約書の確認箇所、資産計上された端末について経理部門と相談すべき項目は、
            <Link href="/situation/houjin/lease-shisan-chui/" className="text-vermilion underline underline-offset-4">リース品・資産計上した端末を手放す際の注意点</Link>
            のページでご説明しています。契約内容・会計方針により扱いが異なるため、判断はリース会社・経理部門へのご確認を前提としてください。
          </p>
        </section>

        {/* 流れ */}
        <section className="mt-14">
          <h2 className="section-title mb-2">法人買取の流れ</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            個人の宅配買取の流れに、「リスト提出」「請求書」「消去証明書」を加えて整理しました。業者によって順序や名称は異なります。
          </p>
          <div className="space-y-5">
            {flowSteps.map((s, i) => (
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
            <Link href="/guide/takuhai-nagare/" className="btn-primary">宅配買取の基本の流れを見る</Link>
            <Link href="/shindan/" className="btn-ghost">売り方診断で確認する</Link>
          </div>
        </section>

        {/* 本人確認 */}
        <section className="mt-14">
          <h2 className="section-title mb-6">法人取引における古物営業法上の本人確認</h2>
          <div className="space-y-4">
            {honninPoints.map((c) => (
              <div key={c.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{c.t}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-loose text-steel-500">
            出典：<a href="https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kobutsu/kaisetsu/hitaimen.html" className="underline" rel="nofollow noopener" target="_blank">警視庁「非対面取引における確認の方法」</a>（2026年12月29日確認・当サイトで要約）。買取不可の端末の処分についての出典：<a href="https://www.env.go.jp/content/900535615.pdf" className="underline" rel="nofollow noopener" target="_blank">環境省「小型家電リサイクル法が始まりました！」パンフレット（PDF）</a>、<a href="https://www.env.go.jp/recycle/waste/lithium_1/index.html" className="underline" rel="nofollow noopener" target="_blank">環境省「リチウムイオン電池関係」</a>（いずれも2026年12月29日確認）。
          </p>
        </section>

        {/* チェックリスト */}
        <section className="mt-14">
          <h2 className="section-title mb-6">法人の端末処分・買取の確認チェックリスト</h2>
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
          <h2 className="section-title mb-6">法人の端末買取に関するよくある質問</h2>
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
              <Link href="/situation/houjin/data-shokyo-shomeisho/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">法人の端末処分とデータ消去証明書</span>
                <span className="mt-1 block text-xs text-steel-500">求められる理由と確認事項</span>
              </Link>
            </li>
            <li>
              <Link href="/situation/houjin/lease-shisan-chui/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">リース品・資産計上した端末を手放す際の注意点</span>
                <span className="mt-1 block text-xs text-steel-500">所有権・残債・社内手続き</span>
              </Link>
            </li>
            <li>
              <Link href="/situation/houjin/jugyoin-tanmatsu-kaishu/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">従業員の業務端末を回収する際の進め方</span>
                <span className="mt-1 block text-xs text-steel-500">回収漏れ・私物混在・MDM解除</span>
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
                <span className="mt-1 block text-xs text-steel-500">解除しないと買取不可になる理由と手順</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/honnin-kakunin/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">買取の本人確認について</span>
                <span className="mt-1 block text-xs text-steel-500">古物営業法に基づく確認の一般知識</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/takuhai-nagare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">宅配買取の流れ</span>
                <span className="mt-1 block text-xs text-steel-500">申込から入金までの一般的な手順</span>
              </Link>
            </li>
            <li>
              <Link href="/situation/kowareta/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">壊れた・起動しないスマホやPCの売り方</span>
                <span className="mt-1 block text-xs text-steel-500">故障端末の扱いと処分先の一般知識</span>
              </Link>
            </li>
            <li>
              <Link href="/compare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">買取業者の統一比較表</span>
                <span className="mt-1 block text-xs text-steel-500">法人対応・データ消去の扱いを同じ基準で比較</span>
              </Link>
            </li>
            <li>
              <Link href="/pc/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">Windows PC・ノートPCの買取</span>
                <span className="mt-1 block text-xs text-steel-500">ストレージのデータ消去が要点</span>
              </Link>
            </li>
            <li>
              <Link href="/mac/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">Mac・MacBookの買取</span>
                <span className="mt-1 block text-xs text-steel-500">Mac専門業者と初期化の要点</span>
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
