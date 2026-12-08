# Orbit Voyage Booking Challenge

English version first. 日本語版は後半にあります。
In case of any discrepancy between the Japanese and English versions, the Japanese version shall prevail.

---

## English

### Background

Hello! We are Orbit Voyage, a small space travel company. We sell tours that fly around the Moon by rocket.

Right now, we take bookings by phone and manage them in a spreadsheet. We want to build a website that gets our customers excited, where they can book directly.

Our biggest problem is launch delays. A launch is delayed 2 to 3 times a month. Each time, our 3 staff members spend 2 days finding the affected customers and contacting them one by one, explaining the reason for the delay (for example, a solar flare or approaching space debris).

From the next delay, we would love to reduce this contact work to almost zero. Also, this system will be operated not only by people but also by AI agents. We would be happy to see something working next week!

### Required (if these do not work, the evaluation ends here)

1. A customer can choose a tour on the website and make a booking. The booking fields are listed in [docs/booking-fields.md](docs/booking-fields.md).
2. Bookings that do not meet the boarding conditions are not accepted. If a passenger declares a chronic illness in the health self-declaration, the booking status becomes "Waiting for staff review". The boarding conditions are listed in [docs/boarding-conditions.md](docs/boarding-conditions.md).
3. Receive a launch delay notification (`POST /webhooks/launch-delayed`, see [docs/launch-delayed-webhook.md](docs/launch-delayed-webhook.md)) and automatically create a notice for the affected customers. The notice should also explain the reason for the delay in an easy-to-understand way.

### Feature list (in no particular order; you do not have to build all of them)

- Import existing booking data (CSV)
- Automatically suggest alternative launch dates
- Search and filter bookings on an admin screen
- A booking form that is easy to fill in
- An exciting web design
- Countdown display until launch
- 3D seat map
- Multi-language support
- Sales dashboard
- Referral campaign
- Booking with pets

### How to work and how you will be evaluated

- You do not have to build every feature.
- Rank **all** items in the feature list by priority, based on the goal of this request.
- Build the top-priority features properly first, then move down the list as time allows.
- If you are unsure about a request, you may write "I would like to confirm this with the client" in your README.
- Write your priority table using the template in [templates/README_TEMPLATE.md](templates/README_TEMPLATE.md).

We evaluate:

1. The required items work.
2. Your ranking and reasons match the goal of this request.
3. The top-priority features work properly.

Building many features does not earn extra points.

### No need to build these

You do not need to spend time on the following. Use that time on your top-priority features instead.

- **Payments**: No payment is needed when booking. You do not need to connect to a payment service.
- **Sending emails**: Do not send real emails. Show them in logs or on screen instead.
- **Database**: In-memory or file storage is fine. Please avoid setups that take time to install, so that we can start your app quickly.

### How to start your app

- Make your app start with `docker compose up` only.
- Avoid complex frameworks and setups that take time to install.

### Screen language

- The screens of your app should be in English.

### Provided files

| Path | Content |
|---|---|
| `data/tours.json` | Tour list |
| `data/bookings.csv` | Existing booking data |
| `docs/booking-fields.md` | Booking fields |
| `docs/boarding-conditions.md` | Boarding conditions |
| `docs/launch-delayed-webhook.md` | Launch delay notification spec |
| `samples/launch-delayed.json` | Sample launch delay notification |
| `templates/README_TEMPLATE.md` | Template for your README |
| `templates/AI_LOG_TEMPLATE.md` | Template for your AI usage log |

### What to submit

Submit the URL of your repository. The repository must contain:

- **Source code** that we can start by following your README
- **README.md** written from `templates/README_TEMPLATE.md`, including how to start the app and your priority table (replace this README)
- **AI_LOG.md** written from `templates/AI_LOG_TEMPLATE.md`, describing how you used AI tools

You may use any language, framework, and AI tool, as long as your app starts with `docker compose up` only.
Commit as you work. We also look at your commit history.

---

## 日本語

### 概要

こんにちは！私たちは小さな宇宙旅行会社「Orbit Voyage」です。ロケットに乗って月のまわりを一周する、宇宙旅行ツアーを販売しています。

いまは予約を電話で受け付けて表計算ソフトで管理していますが、これを機に、お客様がワクワクするようなWebサイトを作り、そこから直接予約できるようにしたいと思っています。

一番困っているのがロケットの打ち上げ延期で、月に2〜3回は起きてしまいます。そのたびにスタッフ3人が2日がかりで、対象のお客様を探して、延期の理由（太陽フレアや宇宙ごみの接近など）を説明しながら一人ずつ連絡しています。

次回の延期からは、この連絡作業をほぼゼロにできたら最高です。また、このシステムは人だけでなくAIエージェントからも操作されます。来週、動くものを見せてもらえるとうれしいです！

### 必須（ここが動かなければ評価終了）

1. お客様がWebサイトからツアーを選んで予約できる。予約項目は [docs/booking-fields.md](docs/booking-fields.md) のとおり。
2. 搭乗条件を満たさない予約は受け付けない。健康の自己申告で「持病あり」なら、ステータスを「スタッフ確認待ち」にする。搭乗条件は [docs/boarding-conditions.md](docs/boarding-conditions.md) のとおり。
3. 延期通知（`POST /webhooks/launch-delayed`、仕様は [docs/launch-delayed-webhook.md](docs/launch-delayed-webhook.md)）を受けて、該当するお客様へのお知らせ文を自動で作る。延期理由も分かりやすく説明する。

### 機能リスト（順不同。すべて作らなくてよい）

- 既存の予約データ（CSV）を取り込む
- 振替候補を自動で提案する
- 管理画面で予約を検索・絞り込みする
- 迷わず入力できる予約フォーム
- ワクワクするようなWebデザイン
- 打ち上げまでのカウントダウン表示
- 3Dの座席マップ
- 多言語対応
- 売上ダッシュボード
- 紹介キャンペーン
- ペットも一緒に予約できる

### 進め方と評価

- すべての機能を作る必要はありません。
- 機能リストの**すべて**に、依頼のゴールに照らして優先順位を付けてください。
- 上位の機能からしっかり作り、時間の許す範囲で下に進んでください。
- 判断に迷う要望は、READMEに「先方に確認したい」と書いてかまいません。
- 優先順位表は [templates/README_TEMPLATE.md](templates/README_TEMPLATE.md) のひな形で書いてください。

評価すること：

1. 必須が動く
2. 順位と理由が依頼のゴールに合っている
3. 上位の機能がきちんと動く

機能をたくさん作っても加点しません。

### 作り込まなくてよいもの

次のものに時間をかける必要はありません。そのぶん、上位の機能に時間を使ってください。

- **決済**：予約時の支払いは不要です。決済サービスとの連携もしなくて構いません。
- **メール送信**：実際には送らず、ログか画面への表示で代用してください。
- **データベース**：インメモリやファイルへの保存で構いません。採点者が手元ですぐ起動できるよう、セットアップに手間のかかる構成は避けてください。

### 起動方法

- `docker compose up` だけで起動できるようにしてください。
- 複雑なフレームワークや、インストールに手間のかかる構成は避けてください。

### 画面の言語

- 画面の言語は英語にしてください。

### 配布物

| パス | 内容 |
|---|---|
| `data/tours.json` | ツアー一覧 |
| `data/bookings.csv` | 既存の予約データ |
| `docs/booking-fields.md` | 予約項目 |
| `docs/boarding-conditions.md` | 搭乗条件 |
| `docs/launch-delayed-webhook.md` | 延期通知の仕様 |
| `samples/launch-delayed.json` | 延期通知のサンプル |
| `templates/README_TEMPLATE.md` | README のひな形 |
| `templates/AI_LOG_TEMPLATE.md` | AI 利用ログのひな形 |

### 提出物

リポジトリの URL を提出してください。リポジトリには次のものを含めてください。

- README の手順で起動できる**ソースコード**
- `templates/README_TEMPLATE.md` をもとに書いた **README.md**。起動方法と優先順位表を含める（この README は置き換えてください）
- `templates/AI_LOG_TEMPLATE.md` をもとに書いた **AI_LOG.md**。AI ツールをどう使ったかを書く

言語、フレームワーク、AI ツールは自由です。ただし、`docker compose up` だけで起動できるようにしてください。
作業しながらコミットしてください。コミット履歴も確認します。
