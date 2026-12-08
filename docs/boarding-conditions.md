# Boarding Conditions / 搭乗条件

## English

A booking is accepted only if **every** passenger meets all of the following conditions.

| Condition | Rule |
|---|---|
| Age | Between 12 and 75 years old (inclusive) on the launch date |
| Number of passengers | 1 to 6 passengers per booking |
| Health self-declaration | Every passenger must answer "None" or "Chronic illness" |

If any passenger does not meet a condition, reject the whole booking and tell the customer why.

If any passenger answers "Chronic illness", accept the booking but set its status to `waiting_staff_review`. Our staff will check it later.

---

## 日本語

予約は、**すべての**搭乗者が次の条件をすべて満たす場合にだけ受け付けます。

| 条件 | ルール |
|---|---|
| 年齢 | 打ち上げ日時点で12歳以上75歳以下 |
| 人数 | 1件の予約につき1〜6名 |
| 健康の自己申告 | 搭乗者全員が「なし」か「持病あり」のどちらかを回答している |

1名でも条件を満たさない場合は、予約全体を受け付けず、理由をお客様に伝えてください。

1名でも「持病あり」と回答した場合は、予約を受け付けたうえでステータスを `waiting_staff_review`（スタッフ確認待ち）にしてください。スタッフが後で確認します。
