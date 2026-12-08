# Boarding Conditions / 搭乗条件

## English

A booking is accepted only if **every** passenger meets all of the following conditions.

| Condition | Rule |
|---|---|
| Age | On the launch date, the passenger has had their 12th birthday and has not yet had their 76th birthday (in other words, 12 to 75 years old). Use the launch date in UTC |
| Number of passengers | 1 to 6 passengers per booking |

If any passenger does not meet a condition, reject the whole booking and tell the customer why.

If any passenger answers "Chronic illness", accept the booking but set its status to `waiting_staff_review`. Our staff will check it later.

---

## 日本語

予約は、**すべての**搭乗者が次の条件をすべて満たす場合にだけ受け付けます。

| 条件 | ルール |
|---|---|
| 年齢 | 打ち上げ日時点で、12歳の誕生日を迎えていて、76歳の誕生日をまだ迎えていない（つまり12歳以上75歳以下）。打ち上げ日は UTC の日付で数える |
| 人数 | 1件の予約につき1〜6名 |

1名でも条件を満たさない場合は、予約全体を受け付けず、理由をお客様に伝えてください。

1名でも「持病あり」と回答した場合は、予約を受け付けたうえでステータスを `waiting_staff_review`（スタッフ確認待ち）にしてください。スタッフが後で確認します。
