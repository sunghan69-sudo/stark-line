# LINE 對話整理（stark-line）

獨立網站：上傳 LINE 匯出的聊天紀錄（.txt），由 Gemini 整理成重點、待辦、下次追蹤日，存到雲端。

- 網址：https://sunghan69-sudo.github.io/stark-line/
- 跟史塔克客戶管理系統（stark-crm）互不隸屬：只有管理員和本站「🛡 帳號審核」核准的人能用。
- 資料只存在 `lineUsers / lineApps / lineMembers`，不讀寫 CRM 資料。
- 後端暫時共用 Firebase 專案 `stark-crm-112f6`；Firestore 規則在 stark-crm 的 `firestore.rules`（LINE 對話整理段落）。之後要拆開，只要換 `firebase-config.js`。
- 原始對話只在瀏覽器解析，不上傳保存。
