import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import { checkedRange, getCategory, getCompany } from "@/lib/companies";
import { jaDate } from "@/lib/site";

/** 本ページの掲載社の確認日の範囲（companies.json の confirmed_date） */
const CHECKED_RANGE = checkedRange(getCategory("pc").companySlugs);

export const metadata: Metadata = {
  title: "パソコンを売るには？店頭・宅配・出張・下取りの比較｜Windows PC・ノートPCの買取条件",
  description:
    `パソコンの売り方を、店頭買取・宅配買取・出張買取・下取りの4つに分けて、送料・支払いの時期・向いている場合を比較しました。ノートPC・デスクトップ・自作PCを売る前のデータ消去と、掲載社の公式サイトの条件も整理しています（確認日：${CHECKED_RANGE}）。`,
  alternates: { canonical: "/pc/" },
};

export default function PcPage() {
  const cat = getCategory("pc");
  const dospara = getCompany("dospara-kaitori").notice;
  return (
    <CategoryHub
      cat={cat}
      kicker="WINDOWS PC"
      checkedLabel={CHECKED_RANGE}
      answer={{
        heading: "パソコンの売り方は4つ。急ぐなら店頭、近くに店がなければ宅配が向いています",
        text: "送料や出張費用を誰が負担するか、いつ支払われるかは、売り方と業者で異なります。PCには個人情報や業務上のデータが残っているため、どの方法でも、渡す前にデータを保存し、消去の方式まで確認したうえで初期化を済ませます。",
        columns: ["売り方", "向いている場合", "送料・費用", "支払い", "掲載社"],
        rows: [
          {
            cells: ["店頭買取", "その日に現金を受け取りたい。持ち運べる大きさである", "送料はかからない", "ハードオフは予約不要で即日現金化、ドスパラはその場で現金払い（混雑などで後日の対応になる場合がある）、ツクモは現金で精算（混雑などで当日に支払えない場合がある）"],
            links: [{ href: "/kaitori/hardoff/", label: "ハードオフ" }, { href: "/kaitori/dospara-kaitori/", label: "ドスパラ" }, { href: "/kaitori/tsukumo-kaitori/", label: "ツクモ" }, { href: "/guide/pc-mochikomi/", label: "持ち込み買取の比較" }],
          },
          {
            cells: ["宅配買取", "近くに店がない。自宅から送りたい", "高く売れるドットコムは送料も返送料も無料。PC WRAPは査定額3,001円以上なら送料無料。ツクモと買取けんさく君は送料が利用者負担", "PC WRAPは商品到着後の翌営業日、ハードオフは契約成立後2〜4営業日"],
            links: [{ href: "/kaitori/takakuureru/", label: "高く売れるドットコム" }, { href: "/kaitori/pcwrap/", label: "PC WRAP" }, { href: "/kaitori/hardoff/", label: "ハードオフ" }, { href: "/guide/takuhai-nagare/", label: "宅配買取の流れ" }],
          },
          {
            cells: ["出張買取", "重くて運べない。台数が多い", "高く売れるドットコムは出張料が無料。パソコン買取.comは買取額から出張費用を差し引く", "高く売れるドットコムとエコリングはその場で支払い（エコリングは10万円を超えると振込になる場合がある）"],
            links: [{ href: "/kaitori/takakuureru/", label: "高く売れるドットコム" }, { href: "/kaitori/eco-ring/", label: "エコリング" }, { href: "/kaitori/pasokai/", label: "パソコン買取.com" }],
          },
          {
            cells: ["下取り", "新しいパソコンに買い替える", "マウスコンピューターは送料が同社の負担（箱は自分で用意）", "現金ではなく、購入代金からの値引き。マウスコンピューターは他社製のパソコンも対象"],
            links: [{ href: "/pc/mouse-computer/", label: "マウスコンピューターの下取り" }],
          },
        ],
        note: <>
          ※ 各社の公式サイトの記載の要約です（確認日と出典は各社のページに記載）。
          {dospara?.intakeStop && <>ドスパラは宅配買取の申し込みを停止しているため、宅配買取の行に含めていません。店頭買取は受け付けています（{jaDate(dospara.checked)}公式確認。<Link href="/kaitori/dospara-kaitori/" className="text-vermilion underline underline-offset-4">ドスパラ中古買取</Link>）。</>}
        </>,
      }}
      h1="パソコンの売り方｜店頭・宅配・出張・下取りの比較と、Windows PC・ノートPCの買取条件"
      intro="パソコンは、店頭買取・宅配買取・出張買取で売るか、買い替えのときに下取りに出します。その日に現金を受け取りたい場合は店頭、自宅から送りたい場合は宅配、重いデスクトップや台数が多い場合は出張、新しいパソコンを買う場合は下取りが候補です。本ページでは、4つの売り方の比較と、Windows PC・ノートPC・デスクトップ・自作PCを売る前の確認点、掲載サービスの条件をご説明します。"
      points={[
        {
          t: "型番・CPU・メモリ・ストレージ・OSの把握",
          d: "「設定」→「システム」→「バージョン情報」でCPU・メモリ・Windowsのエディションを、本体底面や側面のラベルでメーカー型番を確認できます。ノートPCは型番だけで構成が決まらないことが多いため、お申し込みの際にCPU世代・メモリ容量・SSD容量を正確にお伝えいただくと、査定後の条件変更を避けやすくなります。",
        },
        {
          t: "「ドライブのクリーニング」オプションによる初期化",
          d: "Windowsの「このPCを初期状態に戻す」には、ファイルを削除するだけの設定と、ドライブをクリーニングする設定があります。売却時は後者を選ぶのが一般的な考え方です。BitLockerで暗号化されている場合は回復キーの扱いも含め、データ消去ガイドで手順を整理しています。",
        },
        {
          t: "Microsoftアカウントとデバイスの紐付けの解除",
          d: "Microsoftアカウントにサインインして使用していたPCは、アカウントの「デバイス」一覧に登録が残ります。初期化とあわせてアカウント側からそのデバイスを削除しておくと、売却後もご自身のアカウントにそのPCが表示され続ける状態を避けられます。",
        },
        {
          t: "自作PC・パーツ単位の扱い",
          d: "自作PCやパーツ単位（グラフィックボード・CPU・メモリ）の買取は、業者によって対象外であったり、別のサービスでの受付となったりします。メーカー製PCと同じ窓口で申し込めるとは限らないため、お申し込み前に公式サイトで対象品目をご確認ください。",
        },
      ]}
      cautions={[
        {
          t: "起動しないPC・OSが入っていないPCの場合",
          d: "起動しないPCはご自身でデータを消去できないため、ストレージを取り外して手元に残す、あるいは物理的に破壊するといった選択肢を先に検討するのが一般的です。ストレージを抜いた状態で買取対象になるかどうかは業者により異なります。",
        },
        {
          t: "ライセンス・ソフトウェアの扱い",
          d: "Officeなどのソフトウェアライセンスは、プリインストール版と別売り版で扱いが異なります。別売りのライセンスはご自身の他のPCに移行できる場合があるため、初期化前にライセンス認証の解除や移行の可否をご確認ください。",
        },
        {
          t: "ACアダプタ・付属品の有無",
          d: "ノートPCはACアダプタの有無を条件に含める業者が多い傾向があります。純正アダプタがお手元にある場合は、本体と一緒に送るのが基本です。デスクトップは本体のみが対象で、モニターやキーボードは別扱いになるのが一般的です。",
        },
      ]}
      faqs={[
        {
          q: "パソコンの買取と下取りは何が違いますか？",
          a: "買取は、パソコンを売って現金や振込で代金を受け取る方法で、買い替えは必要ありません。下取りは、新しいパソコンを買うときに古いパソコンを渡し、購入代金から値引きを受ける方法です。",
        },
        {
          q: "Windows PCは初期化すればデータは消えますか？",
          a: "「このPCを初期状態に戻す」で「ドライブのクリーニング」を選択すると、通常の削除より復元が困難になるとされています。ただし方式や暗号化の有無によって確実性は異なるため、機密性の高いデータがある場合は、ストレージの物理破壊や専用消去ソフトの利用も含めて検討してください。手順はデータ消去ガイドに整理しています。",
        },
        {
          q: "自作PCやパーツ単体も売れますか？",
          a: "業者によって対象が異なります。掲載サービスの「対象」欄に公式サイトで確認できた範囲を記載しています（確認日は各社ページに記載）。パーツ単体は専門業者の取り扱いとなることもあるため、対象外の場合は他の選択肢をご検討ください。",
        },
        {
          q: "会社のPCをまとめて売りたい場合はどうすればよいですか？",
          a: "法人端末は、データ消去証明書の発行可否・台数対応・集荷の可否など、個人とは確認事項が異なります。掲載サービスの「法人対応」欄と、法人向けの処分・買取のページをあわせてご確認ください。",
        },
      ]}
      guides={[
        { href: "/pc/lenovo/", label: "Lenovo（レノボ）の買取", desc: "PCの受付状況とタブレットの価格一覧の内訳" },
        { href: "/pc/jisaku/", label: "自作PCの買取", desc: "3社の受付条件とOSのライセンスの扱い" },
        { href: "/pc/gaming/", label: "ゲーミングPCの買取", desc: "グラフィックボードから選ぶスペック査定と周辺機器の条件" },
        { href: "/pc/rog-ally/", label: "ROG Allyの買取", desc: "価格表に載る5つの型番と売る前の初期化" },
        { href: "/pc/surface/", label: "Surfaceの買取", desc: "Windows 11対象モデルと更新の終了日、価格表のシリーズ別内訳" },
        { href: "/pc/surface-pro-9/", label: "Surface Pro 9の買取", desc: "価格表10件の構成と2028年10月までのドライバー更新" },
        { href: "/pc/surface-pro-x/", label: "Surface Pro Xの買取", desc: "価格表9件のSQ1・SQ2の構成と終了したドライバー更新" },
        { href: "/pc/chromebook/", label: "Chromebook（クロームブック）の買取", desc: "買取対象の3社の条件と、初期化・自動更新の期限の調べ方" },
        { href: "/pc/nec/", label: "NECパソコンの買取", desc: "買取店の対象の記載とゲオの「LAVIE」63件の内訳、NECの回収窓口" },
        { href: "/pc/surface-pro-7/", label: "Surface Pro 7の買取", desc: "価格表9件の構成とPro 7+との更新期間の違い" },
        { href: "/pc/surface-pro-6/", label: "Surface Pro 6の買取", desc: "価格表16件の構成とサービス終了後のWindows 11対応" },
        { href: "/pc/surface-laptop/", label: "Surface Laptopの買取", desc: "価格表128件の世代・画面サイズ・CPU別の内訳と型番で分かれる行" },
        { href: "/pc/surface-go/", label: "Surface Goの買取", desc: "世代ごとの更新期間とWindows 11への対応" },
        { href: "/pc/vaio/", label: "VAIOの買取", desc: "ソニー製とVAIO株式会社製の見分け方と回収窓口" },
        { href: "/pc/letsnote/", label: "レッツノート（Let's note）の買取", desc: "対象メーカーの記載とリカバリーでのSSD消去、回収の窓口" },
        { href: "/pc/dell/", label: "DELL（デル）の買取", desc: "買取店ごとの対象の記載とゲオの検索結果、回収の窓口" },
        { href: "/pc/hp/", label: "HPパソコンの買取", desc: "買取店ごとの対象の記載とゲオの検索結果23件の内訳、日本HPの回収" },
        { href: "/pc/asus/", label: "ASUS（エイスース）の買取", desc: "ゲオの検索結果291件の内訳とパソコンの対象の記載、ASUSの回収" },
        { href: "/pc/fujitsu/", label: "富士通パソコン（FMV・LIFEBOOK）の買取", desc: "対象に挙げる2社の条件と、富士通の回収窓口" },
        { href: "/pc/dynabook/", label: "dynabook（ダイナブック）の買取", desc: "買取店の「東芝」の記載とdynabookリサイクルセンターの回収" },
        { href: "/pc/mouse-computer/", label: "マウスコンピューターの買取・下取り", desc: "公式の下取りサービスの条件と家庭系パソコンの回収" },
        { href: "/guide/furui-pc/", label: "古いパソコンの買取", desc: "CPUの世代・OS・製造年の条件を5社の公式ページで比較" },
        { href: "/guide/pc-mochikomi/", label: "パソコンの持ち込み買取", desc: "予約の要否・本人確認書類・査定時間の比較" },
        { href: "/guide/pc-jumyou/", label: "パソコンの寿命と買い替えの目安", desc: "平均使用年数7.7年とOS・修理部品の期限" },
        { href: "/guide/pc-shobun/", label: "パソコンの処分方法", desc: "メーカーの無償回収（PCリサイクルマーク）と小型家電回収の窓口" },
        { href: "/guide/data-shokyo/", label: "売却前のデータ消去手順", desc: "Windowsの初期化オプションとBitLocker" },
        { href: "/situation/houjin/", label: "法人のPC・スマホの処分・買取とデータ消去証明", desc: "データ消去証明と台数対応の確認事項" },
        { href: "/situation/kowareta/", label: "壊れた・起動しない端末の売り方", desc: "起動しないPCのデータリスクと処分先" },
        { href: "/guide/takuhai-nagare/", label: "宅配買取の流れと梱包方法", desc: "PCの梱包・発送時の注意点" },
      ]}
    />
  );
}
