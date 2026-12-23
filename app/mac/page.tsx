import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import { getCategory, getCompany } from "@/lib/companies";
import { jaDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "MacBook買取はどこがいい？Apple下取り・Mac専門の宅配・店頭・出張の選び方と各社の条件",
  description:
    "MacBook・iMac・Mac miniはどこで売るのがいいかを、Apple Trade In（下取り）・Mac専門の宅配買取・店頭買取・出張買取に分けて、掲載社の公式の記載（送料・故障品の扱い）で整理しました。モデル特定・「探す」の解除・初期化など売る前の準備もまとめています。",
  alternates: { canonical: "/mac/" },
};

export default function MacPage() {
  const cat = getCategory("mac");
  /** 買取の新規受付の停止（companies.json の notice.intakeStop）。再開したら intakeStop を消すと、ドスパラの案内が元の文に戻る */
  const notice = getCompany("dospara-kaitori").notice;
  const stop = notice?.intakeStop ? `ドスパラは買取の新規受付を停止しています（${jaDate(notice.checked)}公式確認・再開時期の記載なし）。` : null;
  const dosparaLink = stop ? [] : [{ href: "/kaitori/dospara-kaitori/", label: "ドスパラ" }];
  return (
    <CategoryHub
      cat={cat}
      kicker="MAC"
      answer={{
        heading: "MacBookはどこで売るのがいい？目的別の売り先と、掲載社の公式の記載",
        text: "MacBook・iMac・Mac miniの売り先は、Appleの下取り（Apple Trade In）、Mac専門の宅配買取、店頭買取、出張買取の4つに分かれます。年式・チップ・メモリ・ストレージで価格表の行が分かれるため、「このMacについて」の表示どおりに申し込み、2〜3社の査定額を比べてから決めると、差を見落としにくくなります。",
        columns: ["目的", "売り先と公式の記載", "詳しい条件"],
        rows: [
          { cells: ["新しいApple製品を買う", "Apple Trade In（下取り）。新しいApple製品の購入代金から下取り額分を割り引くか、Apple Gift Cardで受け取ります。Macは佐川急便に集荷を依頼して送り、送料は無料です。動作しない機能がある場合は申し込めません。"], links: [{ href: "/kaitori/apple-trade-in/", label: "Apple Trade In" }] },
          { cells: ["自宅から送る（故障品を含む）", "Mac買取ネットは宅配買取専門で、送料は無料（佐川急便が自宅へ集荷）、持ち込みには対応していません。電源が入らない・画面割れ・水没・HDD異常の故障品（ジャンク品）も買取対象と記載しています（対象外となる商品もあり）。" + (stop ? "" : "ドスパラの楽々宅配買取も、箱サイズ160cm以下なら送料無料です。")], links: [{ href: "/kaitori/mac-kaitori-net/", label: "Mac買取ネット" }, ...dosparaLink] },
          { cells: ["店頭で売る", stop ? `イオシス・モバイル一番・ツクモ・ハードオフ・セカンドストリートが店頭買取に対応しています。${stop}` : "イオシス・モバイル一番・ドスパラ・ツクモ・ハードオフ・セカンドストリートが店頭買取に対応しています。ドスパラは、正常に起動しないパソコン（電源が入らない・映像が出ない等）を買取対象外としています。"], links: [{ href: "/kaitori/iosys-kaitori/", label: "イオシス" }, ...dosparaLink, { href: "/kaitori/tsukumo-kaitori/", label: "ツクモ" }, { href: "/kaitori/hardoff/", label: "ハードオフ" }] },
          { cells: ["自宅に来てもらう（出張）", "ハードオフ（パソコンは出張買取に対応）、エコリング（スマホ・PCは店頭・出張の品目に掲載）、セカンドストリート（パソコンを含む家電は店頭・宅配・出張）が出張買取を掲載しています。"], links: [{ href: "/kaitori/hardoff/", label: "ハードオフ" }, { href: "/kaitori/eco-ring/", label: "エコリング" }, { href: "/kaitori/2nd-street/", label: "セカンドストリート" }] },
          { cells: ["送料の負担に注意する社", "ツクモ（配送買取は発払い）、買取けんさく君、買取ルデヤ（元払い）は、送料が利用者負担です。買取ルデヤは新品・未開封の商品を基本の買取対象とし、Mac bookは「アップル保証開始済は買取不可」と記載しています。"], links: [{ href: "/kaitori/tsukumo-kaitori/", label: "ツクモ" }, { href: "/kaitori/kaitori-kensakukun/", label: "買取けんさく君" }, { href: "/kaitori/kaitori-rudeya/", label: "買取ルデヤ" }] },
        ],
        note: <>※ 表の記載は、各社の業者ページに掲載している公式サイトの確認内容の要約です（確認日は各社ページに記載）。当サイトではMacの買取店の価格を機種ごとに掲載していないため、金額は各社の公式サイトや査定でご確認ください。</>,
      }}
      h1="Mac・MacBookの買取｜専門サービスへの発送前に確認したい判断ポイント"
      intro="MacBook Air・MacBook Pro・iMac・Mac mini・Mac Studioは、モデルの世代とチップ（Intel／Apple silicon）、メモリ・ストレージ構成で買取条件が細かく分かれます。Macを専門に扱う買取サービスという選択肢もあり、モデルの特定や構成の確認に精通した体制を掲げている場合があります。本ページでは、Macの売却前に確認したい一般的な判断ポイントと、掲載サービスの公式サイトで確認した条件をご説明します。"
      models={{
        title: "モデル別の確認事項",
        lead: "MacBook・iMac・Mac miniは、年式・チップ・画面サイズ・構成などで買取店の価格表の行が分かれます。モデルの特定方法と、Mac専門の買取サービスの価格表・状態ランクの読み方を、モデル別のページで整理しています（確認日は各ページに記載）。",
        items: [
          { href: "/mac/macbook-pro/", label: "MacBook Proの買取", desc: "モデルの特定、状態ランクと付属品による減額、価格表の読み方" },
          { href: "/mac/macbook-air/", label: "MacBook Airの買取", desc: "IntelとApple siliconの見分け方、色ごとの価格行と状態ランク" },
          { href: "/mac/macbook-neo/", label: "MacBook Neoの買取", desc: "部品番号8種と256GB・512GBの見分け方、付属品の条件" },
          { href: "/mac/imac/", label: "iMacの買取", desc: "年式ごとの最終対応macOS、キーボード・マウスの欠品と画面の状態" },
          { href: "/mac/mac-mini/", label: "Mac miniの買取", desc: "部品番号で確かめる年式、最終対応macOSと価格表の掲載範囲" },
          { href: "/mac/mac-pro/", label: "Mac Proの買取", desc: "年式ごとの部品番号・最終対応macOSと価格表の掲載範囲" },
          { href: "/mac/mac-studio/", label: "Mac Studioの買取", desc: "チップごとの部品番号・機種IDと価格表の掲載範囲" },
        ],
        note: <>※ Macの買取店の機種ごとの価格は、当サイトでは掲載しておりません。Appleのシリーズ別の最大下取り額は、<Link href="/kaitori/apple-trade-in/" className="text-vermilion underline underline-offset-4">Apple Trade Inのページ</Link>に掲載しています。</>,
      }}
      points={[
        {
          t: "モデル名・年式・チップ・構成の特定",
          d: "Appleメニュー→「このMacについて」で、モデル名（例: MacBook Air（M2, 2022））・チップ・メモリ・ストレージを確認できます。同じ見た目でも年式や構成で条件が大きく異なるため、お申し込みの際は、この画面の情報をそのまま入力することをおすすめします。シリアル番号も同じ画面で確認できます。",
        },
        {
          t: "「探す」の解除後のサインアウトと初期化",
          d: "Macも iPhone と同様にアクティベーションロックの対象です。システム設定のApple IDから「Macを探す」をオフにし、iCloud・iMessage・FaceTimeからサインアウトしてから初期化します。Apple siliconまたはT2チップ搭載機は「すべてのコンテンツと設定を消去」で一括処理できるのが一般的です。",
        },
        {
          t: "チップとOSによる初期化方法の違い",
          d: "「すべてのコンテンツと設定を消去」が使えない旧機種（Intel・T2非搭載）は、macOS復旧からディスクユーティリティで消去し、macOSを再インストールする手順になるのが一般的です。売却前の手順はデータ消去ガイドで機種別に整理しています。",
        },
        {
          t: "付属品・箱・電源アダプタの有無",
          d: "純正の電源アダプタや箱の有無を条件に含める業者があります。お手元にある場合は、本体と一緒に送ることで条件が変わる場合があります。また、キーボード配列（JIS/US）やカスタム構成（CTOモデル）は申告項目となることがあるため、事前に正確に把握しておくことをおすすめします。",
        },
      ]}
      cautions={[
        {
          t: "ファームウェアパスワード・MDMの有無",
          d: "会社支給のMacなどでファームウェアパスワードやMDM（モバイルデバイス管理）が設定されていると、初期化後も制限が残り買取が成立しないことがあります。法人端末は、組織の管理者による解除が必要です。法人向けの処分・買取のページもあわせてご参照ください。",
        },
        {
          t: "バッテリーの状態と充放電回数",
          d: "MacBookはバッテリーの充放電回数や状態（「システム情報」→「電源」で確認）が査定の確認項目になることがあります。膨張しているバッテリーは輸送上のリスクもあるため、状態を正確に申告してください。",
        },
        {
          t: "外付けストレージ・Time Machineのバックアップ",
          d: "初期化の前に、Time Machineや外付けドライブ、iCloudにバックアップを取っておいてください。写真ライブラリや書類は初期化すると復元できません。バックアップの完了を確認してから消去に進むのが基本です。",
        },
      ]}
      faqs={[
        {
          q: "MacBookはどこで売るのがいいですか？",
          a: `目的で分かれます。新しいApple製品を買うならApple Trade In（下取り）、自宅から送りたい場合や故障品はMac専門の宅配買取（Mac買取ネットは送料無料・故障品も対象と記載）、すぐに売りたいなら店頭買取（イオシス・${stop ? "" : "ドスパラ・"}ツクモ・ハードオフなど）、自宅に来てもらうなら出張買取（ハードオフ・エコリング・セカンドストリート）が候補です。各社の条件は、このページ冒頭の表と各社ページでご確認ください。`,
        },
        {
          q: "Macにもアクティベーションロックはありますか？",
          a: "あります。Apple siliconまたはT2チップを搭載したMacで「Macを探す」がオンの場合、アクティベーションロックが有効になるのが一般的です。売却前に「探す」をオフにし、Apple IDからサインアウトしてください。詳細はアクティベーションロックのガイドをご覧ください。",
        },
        {
          q: "古いIntel Macでも買取対象になりますか？",
          a: "対象モデルの範囲は業者によって異なります。掲載サービスの「対象」欄に公式サイトで確認できた範囲を記載しています（確認日は各社ページに記載）。年式の古いモデルは対象外となる場合もあるため、お申し込み前に各社公式サイトで対象一覧をご確認ください。",
        },
        {
          q: "Mac専門の買取サービスと総合買取店はどう違いますか？",
          a: "一般に、Mac専門サービスはモデル・構成の特定や動作確認に精通した体制を掲げていることが多く、総合店はMac以外の品目もまとめて売却できる点が特徴です。どちらが適しているかはモデルや状況によるため、条件表で送料・返送料・入金の条件を比較のうえご判断ください。",
        },
      ]}
      guides={[
        { href: "/guide/data-shokyo/", label: "売却前のデータ消去手順", desc: "Macのサインアウトと消去の順番" },
        { href: "/guide/apple-seihin/", label: "Apple製品の買取", desc: "iPhone・iPad・Macを受け付ける窓口とApple Trade Inの条件" },
        { href: "/guide/activation-lock/", label: "アクティベーションロックと「探す」の解除", desc: "「Macを探す」の解除と遠隔削除" },
        { href: "/situation/houjin/", label: "法人のPC・スマホの処分・買取とデータ消去証明", desc: "MDM解除とデータ消去証明の確認事項" },
        { href: "/guide/takuhai-nagare/", label: "宅配買取の流れと梱包方法", desc: "ノートPCの梱包と発送時の注意点" },
      ]}
    />
  );
}
