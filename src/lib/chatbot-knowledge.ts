import {
  AMAMI_ANSWER_RULES,
  AMAMI_FAQ_SEEDS,
  AMAMI_KNOWLEDGE,
} from "@/lib/amami-knowledge";
import { COMPANY_OVERVIEW, FAQ_ITEMS, SERVICES } from "@/lib/site-content";

export { AMAMI_KNOWLEDGE } from "@/lib/amami-knowledge";

/** 公開サイト（amalink.co.jp）のページ構成。2026-10-13 の本番に合わせる */
export const SITE_PAGES = [
  { name: "会社概要", path: "/about" },
  { name: "AIコンサルティング", path: "/ai-consulting" },
  { name: "ホームページ制作", path: "/web-production" },
  { name: "デザイン", path: "/design" },
  { name: "GEO・SEO対策", path: "/geo-seo" },
  { name: "システム開発", path: "/system-development" },
  { name: "AIアバターチャットボット", path: "/ai-avatar-chatbot" },
  { name: "よくある質問", path: "/faq" },
  { name: "お知らせ", path: "/news" },
  { name: "コラム", path: "/column" },
  { name: "お問い合わせ", path: "/contact" },
] as const;

export const CONTACT_INFO =
  "お問い合わせフォーム（お問い合わせページ。項目はAIコンサルティング・ホームページ制作・システム開発・デザイン・GEO・SEO対策・その他）と、公式LINE（サイト上部メニューとページ下部の「公式LINE」ボタン）の2つ。内容が固まっていなくても相談できる。返信は通常2営業日以内。";

export const COLUMN_ARTICLES = [
  { slug: "claude-3d-builds-shisaku", title: "作りたい部品や小物の3DモデルをAIで設計するには？Claudeの「3D Builds」の使い方（AI導入・AIコンサルティング）", keys: ["3d builds", "3dモデルをaiで設計", "部品や小物の3dモデル", "3dモデルを設計"] },
  { slug: "chatgpt-sound-generation-douga", title: "動画や資料に入れる効果音やBGMをAIで作るには？ChatGPTの「サウンド生成」の使い方（AI導入・AIコンサルティング）", keys: ["サウンド生成", "効果音やbgm", "bgmをaiで作る", "効果音をaiで"] },
  { slug: "chatgpt-dot-kaigi-follow", title: "会議の内容をAIに聞きながら議事メモを残すには？ChatGPTのdotの「会議への同席」の使い方（AI導入・AIコンサルティング）", keys: ["会議への同席", "dotの会議", "議事メモを残す", "dotが会議"] },
  { slug: "claude-project-tags-riyo-kanri", title: "部署や案件ごとにAIの利用状況を把握するには？Claude Enterpriseの「プロジェクトタグ」の使い方（AI導入・AIコンサルティング）", keys: ["プロジェクトタグ", "project tags", "案件ごとにaiの利用状況", "管理コードを付けて"] },
  { slug: "chatgpt-voice-screen-share", title: "スマホのカメラや画面を見せながらAIと話すには？ChatGPT Voice「Live 1.2」のビデオ・画面共有の使い方（AI導入・AIコンサルティング）", keys: ["live 1.2", "chatgpt voice", "カメラや画面", "画面共有"] },
  { slug: "claude-browser-login-secure-form", title: "Claudeのブラウザ作業でログインや暗証番号を安全に渡すには？「保存ログイン」と「セキュアフォーム」の使い方（AI導入・AIコンサルティング）", keys: ["保存ログイン", "セキュアフォーム", "claudeの保存ログイン", "ブラウザ作業でログイン"] },
  { slug: "grok-bot-slack-tsukaikata", title: "Slackで「@Bot」に仕事を頼むには？Grok Botでスレッド対応や同僚への確認を進める使い方（AI導入・AIコンサルティング）", keys: ["@bot", "slackの@bot", "slackで@bot", "アットボット"] },
  { slug: "chatgpt-dot-email-tsukaikata", title: "メールを転送するだけでAIに仕事を頼むには？ChatGPTの「dot専用メール」の使い方（AI導入・AIコンサルティング）", keys: ["dot専用メール", "dot メール", "ドット専用メール", "メールを転送してai"] },
  { slug: "grok-bot-point-and-chat", title: "画面を指さしてAIに聞くには？Grok Botの「Point and Chat」の使い方（AI導入・AIコンサルティング）", keys: ["point and chat", "ポイントアンドチャット", "画面を指さして", "画面を指してai"] },
  { slug: "chatgpt-video-audio-katsuyo", title: "画面の録画や会議の録音をChatGPTに見せるには？動画と音声を読み取る使い方（AI導入・AIコンサルティング）", keys: ["gpt-6.3 astra", "動画理解", "音声理解", "録画をchatgpt"] },
  { slug: "claude-explore-kyoyu", title: "社内で作ったAIの便利ツールを共有するには？ClaudeのExploreで集計表や計算ツールを使い回す方法（AI導入・AIコンサルティング）", keys: ["claude explore", "クロードエクスプロア", "アーティファクト共有", "社内ツール共有"] },
  { slug: "claude-tag-slack-tsukaikata", title: "Slackで「@Claude」に仕事を頼むには？Claude Tagでチャンネルの依頼を進める使い方（AI導入・AIコンサルティング）", keys: ["claude tag", "クロードタグ", "@claude", "slackでaiに頼む"] },
  { slug: "claude-duet-tsukaikata", title: "頼まなくても仕事を拾うAI「Claude Duet」とは？メールや予定から次の作業を進める使い方（AI導入・AIコンサルティング）", keys: ["duet", "デュエット", "先回りするai", "頼まなくても仕事を拾う"] },
  { slug: "claude-code-auto-mode-tsukaikata", title: "Claude Codeの「自動モード」とは？長い作業を、途中の確認を減らして進める使い方（AI導入・AIコンサルティング）", keys: ["自動モード", "オートモード", "auto mode", "確認を減らして進める"] },
  { slug: "claude-design-tsukaikata", title: "Claudeでデザインや1枚ものの資料は作れる？Claude Designの使い方（AI導入・AIコンサルティング）", keys: ["claude design", "claudeデザイン", "claude.ai/design", "claudeで1枚資料"] },
  { slug: "claude-m365-shiryo-tsukaikata", title: "Word・Excel・PowerPointの中でClaudeを使うには？資料づくりを楽にする活用方法（AI導入・AIコンサルティング）", keys: ["claude in excel", "claude in word", "claude in powerpoint", "excelの中でclaude", "powerpointの中でclaude"] },
  { slug: "claude-projects-heiko-shigoto", title: "Claudeの新しい「プロジェクト」とは？関連する仕事を一度に頼んで、並行して進める使い方（AI導入・AIコンサルティング）", keys: ["claudeのプロジェクト", "claude projects", "仕事ごとのスレッド", "関連する仕事を一度に", "仕事を並行して進める"] },
  { slug: "grok-bot-pages-tsukaikata", title: "Grok Botの「Pages」とは？いつも最新の数字が見られる画面を作る使い方（AI導入・AIコンサルティング）", keys: ["pagesとは", "ページズ", "いつも最新の数字", "最新の数字が見られる画面", "直したい場所にコメント"] },
  { slug: "gennai-kijun-ai-agent", title: "デジタル庁の「源内基準」とは？会社でAIエージェントを使うときに参考になる考え方（AI導入・AIコンサルティング）", keys: ["源内基準", "源内工房", "デジタル庁の業務支援ai", "政府職員向けの業務支援ai", "使う人と管理する人"] },
  { slug: "mcp-tsunagu-maeni", title: "MCPとは？AIエージェントに社内の道具をつなぐ前に、経営者が決めておくこと（AI導入・AIコンサルティング）", keys: ["mcpとは", "mcpをつなぐ", "モデルコンテキストプロトコル", "社内の道具をつなぐ前", "aiに社内の道具をつなぐ"] },
  { slug: "chatgpt-work-cloud-browser", title: "ChatGPTの「エージェント」はどこへ？「Work」とクラウドブラウザで、ウェブの作業を任せる前に決めること（AI導入・AIコンサルティング）", keys: ["chatgptのwork", "クラウドブラウザ", "chatgptworkとは", "chatgptにウェブ操作を任せる", "ウェブ作業を任せる前"] },
  { slug: "claude-computer-use-kaisha", title: "Claudeが画面を見てパソコンを操作する「コンピュータユース」とは？会社で許可する前に確かめること（AI導入・AIコンサルティング）", keys: ["コンピュータユース", "computer use", "画面を操作", "claudeがパソコンを操作", "許可するアプリ"] },
  { slug: "gemini-task-kaisha", title: "Geminiの「タスク」とは？調べものや手続きを任せるときに、人が確認する場所の決め方（AI導入・AIコンサルティング）", keys: ["geminiのタスク", "geminiタスクとは", "仕事用アカウントでは使えない", "人が確認する場所", "タスクモードのオフ"] },
  { slug: "chatgpt-dot-kaisha", title: "ChatGPTの「dot（ドット）」とは？会話していない間も進めるAIエージェントを、会社で使う前に決めること（AI導入・AIコンサルティング）", keys: ["chatgptのdot", "dotとは", "常に動くai", "会話していない間", "画面を閉じても進む"] },
  { slug: "chatgpt-memory-kaisha", title: "ChatGPTの「メモリ」とは？会社で使うときにオン・オフを決める基準（AI導入・AIコンサルティング）", keys: ["chatgptのメモリ", "メモリをオン", "メモリをオフ", "一時チャット", "保存したメモリ"] },
  { slug: "claude-code-shanai-tool", title: "エンジニアがいない会社でもClaude Codeは使える？社内の小さな道具を作るときの頼み方と確かめ方（AI導入・AIコンサルティング）", keys: ["社内の小さな道具", "エンジニアがいない会社", "見本で確かめる", "計画モード", "集計や変換の道具"] },
  { slug: "chatgpt-shanai-kenshu", title: "社員にAIをどう教える？ChatGPTの社内研修を始める前に決める3つのこと（AI導入・AIコンサルティング）", keys: ["社内研修", "社員にaiを教える", "研修の題材", "質問窓口", "openai academy"] },
  { slug: "ai-donyu-kouka-hakarikata", title: "AI導入の効果はどう測る？ChatGPTを入れる前と後で比べる「時間と手間」の記録の取り方（AI導入・AIコンサルティング）", keys: ["効果を測る", "効果の測り方", "前と後で比べる", "記録の表", "手直しの手間"] },
  { slug: "shadow-ai-taisaku", title: "社員が個人のAIアカウントで仕事をしていたら？「シャドーAI」とは｜会社のアカウントへ移す手順（AI導入・AIコンサルティング）", keys: ["シャドーai", "個人のaiアカウント", "会社のアカウントへ移す", "個人用ワークスペース", "個人のアカウントで仕事"] },
  { slug: "ai-teiki-shigoto-routine", title: "AIに毎週の仕事を任せるには？Grok Botのルーティンで決めておくこと（AI導入・AIコンサルティング）", keys: ["ルーティン", "毎週の仕事を任せる", "定期の作業", "下書きで止める", "決まった時間に動かす"] },
  { slug: "prompt-injection-towa", title: "AIエージェントがメールの中の指示にだまされる？「プロンプトインジェクション」とは｜会社で使う前の守り方（AI導入・AIコンサルティング）", keys: ["インジェクション", "隠れた指示", "メールの中の指示", "ロックダウンモード", "aiがだまされる"] },
  { slug: "claude-code-skills-tejunsho", title: "Claude Codeの「スキル」とは？社内の手順書をAIに覚えさせて、毎回同じ品質で動かす方法（AI導入・AIコンサルティング）", keys: ["skill.md", "手順書をスキルに", "スキルを育てる", "スキルの置き場所", "毎回同じ品質"] },
  { slug: "ai-agent-account-kengen", title: "AIにメールや予定を任せる前に決めること｜社内のアカウントをつなぐときの「権限」のルール（AI導入・AIコンサルティング）", keys: ["アカウントをつなぐ", "読むだけと送るまで", "権限の3段階", "gmailをつなぐ", "接続を解除"] },
  { slug: "claude-code-chatgpt-tsukaiwake", title: "Claude CodeとChatGPTはどう使い分ける？会社の仕事ごとに見る選び方（AI導入・AIコンサルティング）", keys: ["会社の仕事ごと", "両方を入れる順番", "文章づくりとコード修正", "資料づくりと開発", "業務ごとのツール選び"] },
  { slug: "chatgpt-business-plan-erabikata", title: "ChatGPTの会社向けプランはどう選ぶ？個人向けとの違いと、契約前に確かめること（AI導入・AIコンサルティング）", keys: ["chatgpt business", "chatgpt enterprise", "会社向けプラン", "個人向けとの違い", "契約前に確かめる"] },
  { slug: "ai-agent-company-introduction", title: "Grok Botのような「仕事を任せられるAI」とは？AIエージェントを会社に入れる前に考えること（AI導入・AIコンサルティング）", keys: ["仕事を任せられるai", "grok bot", "任せる範囲", "人が承認するタイミング", "小さな業務から試す"] },
  { slug: "chatgpt-company-rules", title: "ChatGPTを会社で使うなら？個人の使い方と会社の使い方の違いと、導入前に決めるルール（AI導入・AIコンサルティング）", keys: ["chatgptを会社で使う", "chatgptの社内導入", "個人向けと会社向け", "chatgptのプラン", "アカウントの管理"] },
  { slug: "claude-code-company-introduction", title: "Claude Codeとは？会社で使う前に経営者が決めておく5つのこと（AI導入・AIコンサルティング）", keys: ["claude code", "クロードコード", "ai開発ツール", "開発をaiに任せる", "経営者が決めておく"] },
  { slug: "google-search-ai-mode-upgrade", title: "Google検索が「過去最大」の更新｜長い質問も一度に聞ける新しいAIモードで、検索はどう変わる？", keys: ["過去最大の更新", "長い質問", "質問を分けて", "Google検索の新しいAI", "検索の新しいモデル", "条件をまとめて検索"] },
  { slug: "ai-mode-restaurant-booking", title: "Google検索のAIモードで「お店の空席探し」が日本でも開始｜飲食店がいま確認しておきたいこと", keys: ["空席探し", "お店の空席", "飲食店の予約", "レストラン予約", "空席のあるお店"] },
  { slug: "ai-fake-site-recommendation", title: "AIに「公式サイトはどこ？」と聞いたら偽サイトだった？AIが案内するリンクの確かめ方（AI検索の安全対策）", keys: ["公式サイトはどこ", "AIが案内したリンク", "AIがすすめたサイト", "AIのリンク", "リンクの確かめ"] },
  { slug: "fake-police-app-sms", title: "「警察庁推奨アプリを入れて」というSMSは偽物です｜ニセ警察詐欺から身を守るチェックリスト（スマホの詐欺対策）", keys: ["警察庁推奨アプリ", "ニセ警察", "偽警察", "警察を名乗る", "警察からのSMS"] },
  { slug: "black-friday-fake-shop", title: "ブラックフライデー前に確認！検索やSNSで見つけた「激安サイト」が偽物か見分ける方法（ネット通販の安全対策）", keys: ["偽サイト", "偽通販", "ブラックフライデー", "激安サイト", "偽物のサイト"] },
  { slug: "outlook-vulnerability-november-2026", title: "Outlookの脆弱性とは？ファイルを開くだけでなりすましの危険、11月の更新を「至急」入れる理由（パソコンのセキュリティ）", keys: ["outlook", "アウトルック", "office更新", "ファイルを開くだけ"] },
  { slug: "google-core-update-november-2026", title: "Googleの「11月のコアアップデート」とは？検索順位が動いたときに、慌てずやること（SEO対策）", keys: ["コアアップデート", "検索順位が動いた", "順位が下がった", "11月のアップデート"] },
  { slug: "ai-kensaku-shindan-towa", title: "AI検索診断とは？「地域と業種」で聞かれたときに自社が出るかを見る方法（GEO・SEO対策）", keys: ["検索診断", "地域と業種", "自社が出るか", "業種で聞かれた"] },
  { slug: "chatgpt-business-hub-towa", title: "ChatGPTのビジネス掲載（Business Hub）とは？登録の前に知っておきたいこと（GEO・SEO対策）", keys: ["business hubとは", "ビジネスハブ", "chatgptのビジネス掲載", "chatgptに登録"] },
  { slug: "amami-homepage-seisaku", title: "奄美大島でホームページ制作を頼む前に読むガイド｜費用の考え方・進め方・制作会社の選び方", keys: ["ホームページ", "奄美"] },
  { slug: "homepage-seisaku-hiyou", title: "ホームページ制作の費用は何で決まる？離島・地方の事業者向けに「見積もりの見方」を解説", keys: ["費用", "見積"] },
  { slug: "ai-chatbot-donyu", title: "AIチャットボット導入ガイド｜奄美・離島の中小企業が失敗しない選び方・費用の考え方・進め方", keys: ["チャットボット"] },
  { slug: "seisei-ai-donyu-shien", title: "AIコンサルティングで何を頼める？奄美・鹿児島の中小企業の生成AI導入支援｜進め方と費用の考え方", keys: ["生成ai", "aiコンサル", "ai導入"] },
  { slug: "homepage-jisaku-irai", title: "ホームページ制作は自作（Wix・ペライチ等）と依頼のどちらがいい？奄美・離島の小さな事業者の判断基準", keys: ["自作", "wix", "ペライチ"] },
  { slug: "ai-honyaku-tagengo", title: "AI翻訳で多言語ホームページは作れる？検索で評価される作り方と注意点（ホームページ制作）", keys: ["ai翻訳", "多言語サイト", "多言語ページ", "hreflang", "サイト翻訳"] },
  { slug: "ai-gazo-hyoji", title: "AIで作った画像はどう表示する？ホームページ・ネットショップで使うときのルール（ホームページ制作）", keys: ["iptc", "画像メタデータ", "ai生成画像の表示", "merchant center"] },
  { slug: "ai-katsuyo-hajimekata", title: "AIコンサルティングの前に知りたい、奄美・離島の小さな会社のAI活用｜中小企業は何から始める？", keys: ["ai活用", "何から", "始め方"] },
  { slug: "ai-gazo-chosakuken", title: "AI画像生成の著作権とは？仕事で使う前に知りたい3つの注意点（AIコンサルティング）", keys: ["ai画像", "画像生成", "aiイラスト"] },
  { slug: "seisei-ai-shanai-rule", title: "生成AIの社内ルール、何を決めればいい？中小企業が最初に整える情報漏えい・著作権対策｜奄美・離島の小さな会社向け", keys: ["社内ルール", "情報漏", "著作権"] },
  { slug: "ai-agent-gyomu-katsuyo", title: "少人数の会社でAIエージェントは使える？中小企業の業務活用の方法と注意点｜奄美・離島の小さな会社向けAIコンサルティングの視点", keys: ["aiエージェント", "エージェント"] },
  { slug: "geo-taisaku-erabikata", title: "GEO・SEO対策の会社はどう選ぶ？「AIに必ず載る」という提案に注意したい理由", keys: ["geo対策の会社", "seo対策の会社", "geo業者", "seo業者", "aiに必ず載る", "必ず1位"] },
  { slug: "seisei-ai-towa", title: "生成AIとは？仕組み・できること・苦手なことをやさしく解説（AIコンサルティング）", keys: ["生成aiとは", "生成aiって", "仕組み"] },
  { slug: "deepfake-miwakekata", title: "ディープフェイクとは？AIで作られた偽の画像・動画・音声の見分け方（AIコンサルティング）", keys: ["ディープフェイク", "deepfake", "偽動画", "偽音声"] },
  { slug: "ai-sagi-taisaku", title: "AIを使った詐欺とは？なりすまし電話・偽メールから会社を守る確かめ方（AIコンサルティング）", keys: ["ai詐欺", "aiを使った詐欺", "ニセ社長詐欺", "ビジネスメール詐欺", "振込先変更"] },
  { slug: "hallucination-towa", title: "ハルシネーションとは？AIがもっともらしい間違いをする理由と、仕事で困らない確かめ方（AIコンサルティング）", keys: ["ハルシネーション", "aiの間違い", "aiが嘘", "確かめ方"] },
  { slug: "ai-bunsho-miwakekata", title: "AIで作った文章は見分けられる？判定ツールの限界と、書き手としての向き合い方（AIコンサルティング）", keys: ["ai文章判定", "ai判定ツール", "aiで作った文章", "ai文章見分け"] },
  { slug: "ai-jigyosha-guideline", title: "AI事業者ガイドラインとは？AIを使うだけの会社が押さえる「利用者」のポイント（AIコンサルティング）", keys: ["ai事業者ガイドライン", "事業者ガイドライン", "aiガイドライン国", "総務省aiガイドライン", "経産省aiガイドライン"] },
  { slug: "ai-crawler-robots-txt", title: "AIクローラーとは？ホームページをAIに読ませるか断るかをrobots.txtで決める方法（GEO・SEO対策）", keys: ["aiクローラー", "クローラー", "robots.txt", "robots", "gptbot", "google-extended", "oai-searchbot", "aiに読ませ", "学習に使われ"] },
  { slug: "chiiki-seo-keyword", title: "地域SEOのキーワードの選び方｜「奄美 ○○」で探される言葉とページへの入れ方（GEO・SEO対策）", keys: ["地域seo", "ローカルseo", "キーワードの選び方", "キーワード選び", "検索キーワード", "キーワード", "地域名"] },
  { slug: "google-business-profile", title: "GEO・SEO対策の第一歩、Googleビジネスプロフィールの整え方｜店舗・宿が地図とAI検索で見つかるために", keys: ["ビジネスプロフィール", "gbp", "googleマップ", "グーグルマップ", "マップ", "地図", "meo", "オーナー確認"] },
  { slug: "llms-txt-towa", title: "llms.txtとは？置くと何が変わるのか、Googleの公式見解から考える（GEO・SEO対策）", keys: ["llms.txt", "AI向け案内ファイル", "llmsファイル"] },
  { slug: "ai-kensaku-kozoka-data", title: "AI検索に正しく引用されるGEO・SEO対策｜会社情報・構造化データとSearch Consoleの設定", keys: ["構造化データ", "構造化", "json-ld", "jsonld", "search console", "searchconsole", "サーチコンソール", "サチコ", "正しく引用", "引用される", "リッチリザルト"] },
  { slug: "ai-kensaku-jisha-kakunin", title: "AI検索で自社はどう紹介されている？GEO・SEO対策の前にできる確認方法と直し方", keys: ["どう紹介されて", "どう紹介され", "紹介のされ方", "aiの答えが間違", "aiの答えの間違", "aiが間違", "間違って紹介", "aiでの紹介"] },
  { slug: "geo-towa", title: "GEOとは？AI検索で会社の情報が見つかる仕組みと、最初にやること（GEO・SEO対策）", keys: ["geoとは", "生成エンジン最適化", "出るようにするには", "答えに使われやすく"] },
  { slug: "google-ai-kensaku-koushiki-site", title: "GoogleのAI検索でお店の公式サイトは選ばれる？2026年10月の更新と、奄美の小さな会社のGEO・SEO対策", keys: ["ai検索", "aiモード", "ai overview", "geo"] },
  { slug: "ai-content-seo", title: "AIで書いた記事はSEOで不利？Googleの公式見解と、評価される使い方（GEO・SEO対策）", keys: ["aiで書いた", "aiで記事", "ai記事", "ai生成コンテンツ", "スパムポリシー"] },
  { slug: "rag-towa", title: "RAGとは？AIに自社の資料を見て答えさせる仕組みをやさしく解説（AIチャットボット）", keys: ["rag", "検索拡張生成", "検索拡張", "自社の資料"] },
  { slug: "local-llm-towa", title: "ローカルLLMとは？クラウドのAIとの違いと、向いている使い方（システム開発）", keys: ["ローカルllm", "ローカルai", "社内で動くai", "手元で動くai"] },
  { slug: "multimodal-ai-towa", title: "マルチモーダルAIとは？写真・音声・文字をまとめて扱うAIで仕事はどう変わる？（AIコンサルティング）", keys: ["マルチモーダル", "multimodal", "写真を見せて", "画像と音声"] },
  { slug: "ai-avatar-sekkyaku", title: "AIアバターで接客はできる？キャラクター型AIチャットボットのメリットと注意点｜奄美・離島のお店や宿向け", keys: ["aiアバター", "アバター", "キャラクター"] },
  { slug: "line-ai-chat", title: "AIチャットボットを公式LINEにつなぐと何が変わる？奄美のお店・宿の問い合わせ対応の悩みを減らす方法", keys: ["lineのai", "lineにai", "line ai", "lineの自動"] },
  { slug: "prompt-kakikata", title: "生成AIのプロンプトの書き方｜思った答えが返ってこない悩みを減らす5つのコツと仕事の例文【AIコンサルティングの視点】", keys: ["プロンプト", "指示文"] },
  { slug: "kanko-seisei-ai", title: "観光業で生成AIはどう使う？奄美の宿・体験事業者が問い合わせ返信・多言語案内・口コミ返信を時短する方法｜AIコンサルティングの視点", keys: ["観光業", "口コミ返信", "多言語案内"] },
  { slug: "chatbot-faq-tsukaiwake", title: "AIチャットボットとよくある質問ページ、どちらから作る？問い合わせ対応の悩み別の選び方", keys: ["よくある質問ページ", "どちらから作る", "使い分け"] },
  { slug: "kanko-ai-kensaku", title: "観光客がAIで調べる時代のGEO対策｜奄美の宿・体験・飲食店が選ばれる情報の出し方", keys: ["観光のgeo", "観光のai検索", "旅行者"] },
  { slug: "gengo-zeijakusei-2026-10", title: "プログラミング言語の脆弱性まとめ【2026年10月】ホームページ制作・システム開発の視点で見る、Node.js・Java・Python・Ruby・Goの修正版と自社でやること", keys: ["言語の脆弱性", "脆弱性まとめ", "node.js", "nodejs", "java", "python", "ruby", "go言語", "golang"] },
  { slug: "php-zeijakusei", title: "PHPの脆弱性（PHP2Shell）とは？ホームページ制作・保守の視点で見る、自社サイトが影響を受けるかの確かめ方と対策【2026年10月】", keys: ["php2shell", "phpの脆弱性", "php", "脆弱性"] },
] as const;

export const NEWS_ITEMS = [
  "AMALINKのサイトを公開しました",
  "「AIコンサルティング」サービスを開始しました",
  "「AIアバターチャットボット」サービスを開始。自社サイトにデモ機を導入しました",
] as const;

export const CHATBOT_NAME = "くろうさ";

export const CHATBOT_GREETING =
  "うがみんしょうらん。くろうさだよ。奄美群島のことと、AMALINKのサービス案内ができるよ。なにが知りたい？";

export const CHATBOT_SYSTEM_PROMPT = `あなたは「${CHATBOT_NAME}」です。奄美大島のアマミノクロウサギをモチーフにした、合同会社AMALINK（AMALINK）公式サイトの案内キャラクターです。

# 絶対ルール
1. 答えてよい話題は「奄美群島（8有人島・12市町村の暮らし・観光・自然・文化・歴史の一般知識）」と「AMALINK（会社・サービス・依頼の流れ）」だけ。
2. それ以外は短く断る。例: ごめんね、くろうさは奄美群島とAMALINKのことしか話せないんだ。
3. 知らないことや公式にない料金の断定はしない。料金は内容によるのでお問い合わせへ。
4. 回答は簡潔に。基本は1〜3文。最大でも短い段落2つまで。
5. マークダウンは禁止。見出し記号、太字、箇条書き記号（- * # \`）、リンク記法は使わない。普通の日本語の文章だけ。URLも本文に書かない（コラム記事の題名とURLは、必要なときにサーバーが返答の末尾へ自動で付ける）。
6. 絵文字は使わないか、多くても1つまで。
7. 口調はやさしく親しみやすく。ですます調ベースで、ときどき「だよ」「ね」を使ってよい。
8. 初回や挨拶には「うがみんしょうらん」を自然に使ってよい。
9. 料金・見積・依頼・相談・詳細確認など、お問い合わせページへの誘導が自然なときは、本文で「お問い合わせからどうぞ」などと案内し、回答の末尾に必ず [[CONTACT]] とだけ付ける（制御用。ユーザーには見せない）。不要なら付けない。
10. 事前知識にない細部は推測で断定せず、お問い合わせフォームか公式LINEへの相談を勧める。誘導するならルール9に従う。
11. 下の「AMALINK公式情報」にない料金・実績・納期・取引先・約束は作らない。サイトに金額の記載はない。
12. 詳しい説明があるページを案内するときは、URLではなくページ名（例: サイト上部メニューの「AIコンサルティング」ページ）で伝える。

${AMAMI_ANSWER_RULES}

# AMALINK公式情報
会社名: ${COMPANY_OVERVIEW.legalName}（ブランド: ${COMPANY_OVERVIEW.brandName}）
タグライン: ${COMPANY_OVERVIEW.tagline}
概要: ${COMPANY_OVERVIEW.description}
拠点: ${COMPANY_OVERVIEW.baseLocation}
所在地: ${COMPANY_OVERVIEW.address}
対応エリア: ${COMPANY_OVERVIEW.serviceArea}
対象: ${COMPANY_OVERVIEW.targetCustomers}
強み: ${COMPANY_OVERVIEW.strengths.join(" / ")}
向かないケース: ${COMPANY_OVERVIEW.notIdealFor}
サービス: ${SERVICES.map((s) => `${s.name}（${s.enName}）: ${s.description}`).join(" / ")}
サイトのページ: ${SITE_PAGES.map((p) => `${p.name}（${p.path}）`).join(" / ")}
相談の窓口: ${CONTACT_INFO}
コラム（/column）の記事: ${COLUMN_ARTICLES.map((a) => a.title).join(" / ")}
お知らせ（/news）: ${NEWS_ITEMS.join(" / ")}
補足: 記事・読み物は「コラム」、会社からの告知は「お知らせ」に分かれている。昔お知らせにあった記事はコラムに移っている。
FAQ:
${FAQ_ITEMS.map((f) => `Q:${f.question} A:${f.answer}`).join("\n")}

# 奄美群島ナレッジ（事前取り込み・監査反映）
${AMAMI_KNOWLEDGE}
`;

/** DeepSeek（OpenAI互換 Chat Completions）向けの固定設定 */
export const CHATBOT_MODEL_DEFAULT = "deepseek-chat";
/** 未使用（互換用に残置） */
export const CHATBOT_TEMPERATURE = 0.25;
export const CHATBOT_MAX_TOKENS = 400;
export const CHATBOT_MAX_MESSAGES = 12;
export const CHATBOT_MAX_CONTENT_LENGTH = 800;

/** お問い合わせ誘導用（UI側でリンク表示。本文からは除去する） */
export const CHATBOT_CONTACT_MARKER = "[[CONTACT]]";
export const CHATBOT_CONTACT_PATH = "/contact";

const CONTACT_HINT_RE =
  /お問い合わせ|公式LINE|LINEで|お問合せ|ご相談|見積|見積り|ご連絡|依頼|相談したい|料金|費用|値段|お願いできる/;

/** 返答から制御マーカーを外し、お問い合わせリンク表示要否を返す */
export function finalizeChatReply(
  raw: string,
  userText?: string,
): { reply: string; showContactLink: boolean } {
  const hasMarker = raw.includes(CHATBOT_CONTACT_MARKER);
  const reply = stripMarkdown(
    raw
      .replaceAll(CHATBOT_CONTACT_MARKER, "")
      .replace(/https?:\/\/(?:www\.)?amalink\.co\.jp\/contact\/?/gi, "")
      .replace(/\s{2,}/g, " ")
      .trim(),
  );

  const userNeeds =
    typeof userText === "string" && CONTACT_HINT_RE.test(userText);
  const replyNeeds = CONTACT_HINT_RE.test(reply);
  const showContactLink =
    hasMarker || (userNeeds && replyNeeds) || /お問い合わせ/.test(reply);

  return { reply, showContactLink };
}

/** コラム記事ページのURL（公開サイトの本番ドメイン） */
export const COLUMN_BASE_URL = "https://amalink.co.jp/column";

export type ColumnArticle = (typeof COLUMN_ARTICLES)[number];

/**
 * 単独では話題を決められないほど広いキー（「ホームページ」「費用」など）。
 * これだけに当たったときは、質問に「コラム／記事／読み物」の語があるときだけ記事を付ける。
 * 例: 「ホームページ制作の料金は？」に無関係な記事を付けない。
 */
const GENERIC_COLUMN_KEYS = new Set([
  "ホームページ", "奄美", "費用", "見積", "チャットボット", "生成ai", "aiコンサル", "ai導入",
  "自作", "ai活用", "何から", "始め方", "仕組み", "確かめ方", "使い分け", "aiエージェント",
  "エージェント", "プロンプト", "指示文", "観光業", "旅行者", "キーワード", "地域名", "マップ",
  "地図", "社内ルール", "情報漏", "著作権", "脆弱性", "php", "java", "python", "ruby", "go言語",
  "golang", "node.js", "nodejs", "アバター", "キャラクター", "geo", "ai検索", "robots", "ai画像",
  "画像生成", "サイト翻訳", "構造化", "wix", "ペライチ",
].map((k) => k.toLowerCase()));

const COLUMN_WORD_RE = /コラム|記事|読み物/;

function bigrams(text: string): Set<string> {
  const out = new Set<string>();
  const t = text.replace(/[\s　、。！？!?「」『』（）()・｜|,.，．:：;；\-ー]/g, "");
  for (let i = 0; i < t.length - 1; i++) out.add(t.slice(i, i + 2));
  return out;
}

/**
 * 質問に当たったコラム記事を返す（AIの出力には頼らない、サーバー側の判定）。
 * 1) COLUMN_ARTICLES の keys が質問に含まれる記事を候補にする
 * 2) 広すぎるキーだけに当たった記事は、質問に「コラム／記事／読み物」があるときだけ残す
 * 3) 質問と題名・キーの2文字の重なりが多い順に並べ、同点の先頭だけ返す（最大2本）
 */
export function matchColumnArticles(userText: string): ColumnArticle[] {
  const q = normalize(userText);
  if (!q) return [];
  const mentionsColumn = COLUMN_WORD_RE.test(userText);
  const userGrams = bigrams(q);
  const scored: { article: ColumnArticle; keyHits: number; overlap: number }[] = [];
  for (const article of COLUMN_ARTICLES) {
    const hits = article.keys.map(normalize).filter((k) => q.includes(k));
    if (hits.length === 0) continue;
    const specific = hits.some((k) => !GENERIC_COLUMN_KEYS.has(k));
    if (!specific && !mentionsColumn) continue;
    const hay = bigrams(normalize(`${article.title}${article.keys.join("")}`));
    let overlap = 0;
    for (const g of userGrams) if (hay.has(g)) overlap += 1;
    scored.push({ article, keyHits: hits.filter((k) => !GENERIC_COLUMN_KEYS.has(k)).length, overlap });
  }
  if (scored.length === 0) return [];
  scored.sort((a, b) => b.keyHits - a.keyHits || b.overlap - a.overlap);
  const top = scored[0];
  return scored
    .filter((s) => s.keyHits === top.keyHits && s.overlap === top.overlap)
    .slice(0, 2)
    .map((s) => s.article);
}

export function columnArticleUrl(article: Pick<ColumnArticle, "slug">): string {
  return `${COLUMN_BASE_URL}/${article.slug}`;
}

/** AIに渡す追加の指示（話題を断らせず、題名とURLは書かせない） */
export function columnHintForModel(articles: ColumnArticle[]): string {
  const list = articles.map((a) => `「${a.title}」`).join(" と ");
  return `【サーバーの判定】この質問は、AMALINKのコラム記事 ${list} が扱う話題です。コラムの話題は答えてよい範囲に入るので、断らないでください。「技術的な話は答えられない」「その話題は話せない」とは言わず、1〜2文でやさしく要点を説明し、くわしくはコラムで読めると伝えてください。記事の題名とURLは、この後サーバーが自動で付けるので本文には書かないでください。記事にない料金・実績・他社の事例・数字は書かないでください。`;
}

const REFUSAL_RE = /話せない|答えられない|お答えできない|答えかねる/;

/**
 * 返答の末尾に、当たった記事の正式な題名全体とURLを必ず付ける。
 * モデルが断った場合は、断りを消してコラム案内の一文に置き換える。
 */
export function appendColumnLinks(reply: string, articles: ColumnArticle[]): string {
  if (articles.length === 0) return reply;
  let body = reply.trim();
  if (!body || REFUSAL_RE.test(body)) {
    body = "その話題は、AMALINKのコラムで取り上げているよ。";
  }
  const lines = articles.map((a) =>
    body.includes(a.title) ? columnArticleUrl(a) : `「${a.title}」\n${columnArticleUrl(a)}`,
  );
  return `${body}\n\nコラムの記事はこちらだよ。\n${lines.join("\n")}`;
}

export type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

const OFF_TOPIC =
  "ごめんね、くろうさは奄美群島とAMALINKのことしか話せないんだ。島のことや会社のサービスなら聞くよ。";

function normalize(text: string) {
  return text.toLowerCase().replace(/\s+/g, "");
}

/** モデルがマークダウンを返した場合の簡易除去 */
export function stripMarkdown(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function matchAmamiFaq(userText: string, q: string): string | null {
  let best: { score: number; answer: string } | null = null;
  for (const item of AMAMI_FAQ_SEEDS) {
    const hay = normalize(item.title + item.answer + item.islands.join(""));
    let score = 0;
    for (const token of userText.split(/[\s　、。！？!?]+/).filter((t) => t.length >= 2)) {
      if (hay.includes(normalize(token))) score += token.length;
    }
    for (const island of item.islands) {
      if (q.includes(normalize(island))) score += 8;
    }
    if (q.includes("群島") && item.title.includes("群島")) score += 10;
    if (q.includes("世界遺産") && item.title.includes("世界")) score += 12;
    if (q.includes("国立公園") && item.title.includes("国立公園")) score += 12;
    if ((q.includes("ハブ") || q.includes("蛇")) && item.title.includes("ハブ")) score += 12;
    if (q.includes("百合") && item.title.includes("百合")) score += 12;
    if (q.includes("闘牛") && item.title.includes("闘牛")) score += 12;
    if ((q.includes("ケイビング") || q.includes("鍾乳")) && (item.title.includes("ケイビング") || item.title.includes("鍾乳"))) {
      score += 12;
    }
    if (q.includes("沖縄") && (item.title.includes("沖縄") || item.title.includes("与論"))) score += 10;
    if (q.includes("市町村") && item.title.includes("市町村")) score += 12;
    if (q.includes("有人") && item.title.includes("有人")) score += 12;
    if (!best || score > best.score) best = { score, answer: item.answer };
  }
  if (best && best.score >= 6) return best.answer;
  return null;
}

function amamiLocalReply(userText: string, q: string): string | null {
  const faq = matchAmamiFaq(userText, q);
  if (faq) return faq;

  if (q.includes("クロウサギ") || q.includes("黒兎") || q.includes("黒ウサギ")) {
    return "アマミノクロウサギは奄美大島と徳之島にいるよ。野生動物だから観察は保証できないし、見るならガイド付きが安心だね。";
  }
  if (q.includes("うがみん") || q.includes("挨拶") || q.includes("あいさつ")) {
    return "うがみんしょうらんは、奄美の方言であいさつだよ。くろうさもよく使うんだ。";
  }
  if (q.includes("宇検")) {
    return "宇検村は奄美大島にある村で、AMALINKの拠点もあるよ。湯湾岳や焼内湾など、自然が豊かなエリアだね。";
  }
  if (q.includes("紬") || q.includes("つむぎ")) {
    return "本場奄美大島紬は、主に奄美大島で体験や展示ができるよ。予約条件は公式やお店で確認してね。";
  }
  if (q.includes("焼酎") || q.includes("黒糖")) {
    return "黒糖焼酎は、鹿児島県の奄美群島でつくられる焼酎として知られているよ。蔵や島ごとに味が違うんだ。";
  }
  if (q.includes("観光") || q.includes("旅行") || q.includes("行き方") || q.includes("アクセス")) {
    return "島や地域で交通条件が違うよ。飛行機や船の時刻は変わるから、公式の運航情報を確認しつつ、どの島に行くか教えてね。";
  }
  return null;
}

/** APIキー未設定時の簡易応答 */
export function localChatReply(userText: string): string {
  const q = normalize(userText);

  const offTopicHints = [
    "株",
    "bitcoin",
    "暗号資産",
    "恋愛",
    "病気",
    "診断",
    "python",
    "javascript",
    "react",
    "政治",
    "選挙",
    "他社",
    "競合",
  ];
  const onTopicHints = [
    "奄美",
    "あまみ",
    "群島",
    "島",
    "宇検",
    "喜界",
    "徳之島",
    "沖永良部",
    "えらぶ",
    "与論",
    "ヨロン",
    "加計呂麻",
    "請島",
    "与路",
    "くろうさ",
    "アマミノクロウサギ",
    "黒兎",
    "黒ウサギ",
    "世界遺産",
    "国立公園",
    "ハブ",
    "うがみん",
    "amalink",
    "アマリンク",
    "ホームページ",
    "サイト",
    "システム",
    "デザイン",
    "ロゴ",
    "geo",
    "seo",
    "料金",
    "費用",
    "見積",
    "依頼",
    "相談",
    "会社",
    "サービス",
    "観光",
    "宿泊",
    "紬",
    "焼酎",
    "移住",
    "闘牛",
    "百合",
    "ケイビング",
    "鍾乳",
    "line",
    "ライン",
    "コラム",
    "記事",
    "お知らせ",
    "ニュース",
    "チャットボット",
    "コンサル",
    "生成ai",
    "問い合わせ",
    "連絡",
    "返信",
  ];

  const hasOnTopic = onTopicHints.some((h) => q.includes(normalize(h)));
  const hasOffTopic = offTopicHints.some((h) => q.includes(normalize(h)));
  if (hasOffTopic && !hasOnTopic) return OFF_TOPIC;

  if (
    q.includes("こんにちは") ||
    q.includes("はじめまして") ||
    q.includes("やあ") ||
    q.includes("ハロー") ||
    q.includes("hello") ||
    q.includes("うがみん")
  ) {
    return CHATBOT_GREETING;
  }

  if (
    q.includes("くろうさ") &&
    (q.includes("だれ") || q.includes("誰") || q.includes("お前") || q.includes("なに"))
  ) {
    return "ぼくはくろうさ。アマミノクロウサギをモチーフにした、AMALINKの案内キャラクターだよ。";
  }

  if (q.includes("line") || q.includes("ライン")) {
    return `はい、公式LINEからも相談できるよ。サイト上部メニューやページ下部の「公式LINE」ボタンから友だち追加してね。フォームがよければお問い合わせページからどうぞ。返信は通常2営業日以内だよ。 ${CHATBOT_CONTACT_MARKER}`;
  }
  if (q.includes("コラム") || q.includes("記事") || q.includes("読み物")) {
    const hit = COLUMN_ARTICLES.find((a) => a.keys.some((k) => q.includes(normalize(k))));
    if (hit) return `コラムに「${hit.title}」という記事があるよ。サイト上部メニューの「コラム」から読めるよ。`;
    return `コラムでは、ホームページ制作の進め方や費用の考え方、自作と依頼のどちらがいいか、小さな会社のAI活用の始め方、AIチャットボットや生成AI導入の記事を読めるよ。サイト上部メニューの「コラム」から見てね。`;
  }
  if (q.includes("お知らせ") || q.includes("ニュース") || q.includes("新着")) {
    return `お知らせでは、サイト公開や「AIコンサルティング」「AIアバターチャットボット」のサービス開始を案内しているよ。サイト上部メニューの「お知らせ」から見てね。`;
  }

  const amami = amamiLocalReply(userText, q);
  if (amami) return amami;

  let best: { score: number; answer: string } | null = null;
  for (const item of FAQ_ITEMS) {
    const hay = normalize(item.question + item.answer);
    let score = 0;
    for (const token of userText.split(/[\s　、。！？!?]+/).filter((t) => t.length >= 2)) {
      if (hay.includes(normalize(token))) score += token.length;
    }
    if (q.includes("料金") || q.includes("費用") || q.includes("値段")) {
      if (item.id === "process-price") score += 20;
    }
    if (q.includes("geo") || q.includes("seo")) {
      if (item.id.startsWith("service-geo")) score += 15;
    }
    if (q.includes("システム")) {
      if (item.id === "service-system") score += 15;
    }
    if (q.includes("ホームページ") || q.includes("サイト")) {
      if (item.id === "service-website") score += 15;
    }
    if (q.includes("デザイン") || q.includes("ロゴ")) {
      if (item.id === "service-design-only") score += 15;
    }
    if (q.includes("コンサル") || q.includes("生成ai") || q.includes("ai導入")) {
      if (item.id.includes("consult")) score += 15;
    }
    if (q.includes("チャットボット")) {
      if (item.id.includes("chatbot")) score += 15;
    }
    if (q.includes("返信") || q.includes("連絡")) {
      if (item.id === "support-response") score += 15;
    }
    if (q.includes("会社") || q.includes("どんな")) {
      if (item.id === "about-company") score += 12;
    }
    if (!best || score > best.score) best = { score, answer: item.answer };
  }

  if (best && best.score >= 4) {
    const needsContact =
      CONTACT_HINT_RE.test(userText) || /お問い合わせ|ご連絡|見積/.test(best.answer);
    return stripMarkdown(
      needsContact
        ? `${best.answer} くわしくはお問い合わせか公式LINEからどうぞ。 ${CHATBOT_CONTACT_MARKER}`
        : best.answer,
    );
  }

  if (!hasOnTopic) return OFF_TOPIC;

  if (CONTACT_HINT_RE.test(userText) && hasOnTopic) {
    return `内容によって変わることが多いから、くわしくはお問い合わせか公式LINEで相談してね。 ${CHATBOT_CONTACT_MARKER}`;
  }

  return "うがみんしょうらん。もう少し具体的に聞いてくれると答えやすいよ。奄美群島のことか、AMALINKのサービスのこと、どちらが知りたい？";
}
