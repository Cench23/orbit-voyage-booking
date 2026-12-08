# Launch Delay Notification / 延期通知の仕様

## English

When a launch is delayed, our launch control system sends the following request to your system.

```
POST /webhooks/launch-delayed
Content-Type: application/json
```

### Request body

| Field | Type | Notes |
|---|---|---|
| `event_id` | string | Unique ID of this notification |
| `launch_id` | string | ID of the delayed launch (same as `launch_id` in `data/tours.json`) |
| `tour_id` | string | ID of the tour |
| `original_launch_at` | string (ISO 8601, UTC) | Original launch date and time |
| `new_launch_at` | string (ISO 8601, UTC) or `null` | New launch date and time. `null` if not decided yet |
| `reason_code` | string | `SOLAR_FLARE`, `SPACE_DEBRIS`, `WEATHER`, or `TECHNICAL_ISSUE` |
| `reason_detail` | string | Technical explanation written by engineers. It is not written for customers |
| `sent_at` | string (ISO 8601, UTC) | When this notification was sent |

A sample is in [samples/launch-delayed.json](../samples/launch-delayed.json).

### Response

- Return a `2xx` status code within 10 seconds.
- If no `2xx` response is returned, the same notification (same `event_id`) is sent again.

---

## 日本語

打ち上げが延期されると、打ち上げ管制システムからあなたのシステムに次のリクエストが送られます。

```
POST /webhooks/launch-delayed
Content-Type: application/json
```

### リクエストボディ

| 項目 | 型 | 補足 |
|---|---|---|
| `event_id` | 文字列 | この通知を一意に表す ID |
| `launch_id` | 文字列 | 延期された打ち上げ便の ID（`data/tours.json` の `launch_id` と同じ） |
| `tour_id` | 文字列 | ツアーの ID |
| `original_launch_at` | 文字列（ISO 8601、UTC） | 元の打ち上げ日時 |
| `new_launch_at` | 文字列（ISO 8601、UTC）または `null` | 新しい打ち上げ日時。未定の場合は `null` |
| `reason_code` | 文字列 | `SOLAR_FLARE`、`SPACE_DEBRIS`、`WEATHER`、`TECHNICAL_ISSUE` のいずれか |
| `reason_detail` | 文字列 | 技術者が書いた技術的な説明。お客様向けには書かれていない |
| `sent_at` | 文字列（ISO 8601、UTC） | この通知の送信日時 |

サンプルは [samples/launch-delayed.json](../samples/launch-delayed.json) にあります。

### レスポンス

- 10秒以内に `2xx` のステータスコードを返してください。
- `2xx` が返らなかった場合、同じ通知（同じ `event_id`）がもう一度送られます。
