# Booking Fields / 予約項目

## English

### Booking

| Field | Required | Notes |
|---|---|---|
| Tour | Yes | One of the tours in `data/tours.json` |
| Launch | Yes | One of the launches of the selected tour |
| Representative name | Yes | |
| Email | Yes | |
| Phone | Yes | |
| Preferred language | Yes | `ja` (Japanese), `en` (English), or `id` (Indonesian) |
| Passengers | Yes | 1 to 6 passengers. See below |

### Passenger (for each passenger)

| Field | Required | Notes |
|---|---|---|
| Full name | Yes | |
| Date of birth | Yes | Used to check the age condition |
| Health self-declaration | Yes | "None" or "Chronic illness" |

### Booking status

| Value | Meaning |
|---|---|
| `confirmed` | Confirmed |
| `waiting_staff_review` | Waiting for staff review |
| `cancelled` | Cancelled |

---

## 日本語

### 予約

| 項目 | 必須 | 補足 |
|---|---|---|
| ツアー | 必須 | `data/tours.json` にあるツアーから選ぶ |
| 打ち上げ便 | 必須 | 選んだツアーの打ち上げ便から選ぶ |
| 代表者氏名 | 必須 | |
| メールアドレス | 必須 | |
| 電話番号 | 必須 | |
| 希望言語 | 必須 | `ja`（日本語）、`en`（英語）、`id`（インドネシア語）のいずれか |
| 搭乗者 | 必須 | 1〜6名。下表を参照 |

### 搭乗者（1名ごと）

| 項目 | 必須 | 補足 |
|---|---|---|
| 氏名 | 必須 | |
| 生年月日 | 必須 | 年齢の条件の確認に使う |
| 健康の自己申告 | 必須 | 「なし」か「持病あり」 |

### 予約ステータス

| 値 | 意味 |
|---|---|
| `confirmed` | 確定 |
| `waiting_staff_review` | スタッフ確認待ち |
| `cancelled` | キャンセル済み |
