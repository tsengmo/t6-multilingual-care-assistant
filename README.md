# T6 新進與外籍照服員多語照顧知識助理

本專案是 115 智慧雨林人才培育計畫「技術痛點方案」T6 的純軟體原型，對應痛點 20（新進與外籍照服員傳承）：為新進與外籍照服員提供中、印尼、越三語的機構 SOP 問答，以及將外籍照服員以母語描述的照顧狀況轉譯為標準中文照顧紀錄草稿，協助照顧知識傳承與跨語言溝通；回答範圍僅限經審閱的機構 SOP 教材，不提供醫療診斷，翻譯草稿須由督導或護理師審閱確認。

## 檔案說明

| 檔案 | 說明 |
| --- | --- |
| `src/multilingualCare.js` | 核心邏輯：`loadSopKb()` 載入 SOP 知識庫、`answerSopQuestion(query, lang)` 依關鍵字比對回答多語 SOP 問題、`translateCareNoteToZhDraft({ lang, rawText, caseId })` 將母語照顧描述轉譯為中文紀錄草稿 |
| `scripts/runDemo.js` | 演示腳本：執行印尼語與越南語各一組 SOP 問答及母語轉中文草稿，並將結果寫入 `data/exports/2026-12-09_T6多語問答與轉譯草稿.json` |
| `package.json` | 專案資訊（`ltc-t6-multilingual-care-assistant` v1.0.0，ESM，零相依套件），提供 `npm run demo` 指令 |
| `data/sop_kb.json` | SOP 知識庫（2 筆）：`SOP_01` 移位與防跌安全、`SOP_02` 飲水與防嗆咳，每筆含中文、印尼語（`id_lang`）、越南語（`vi`）回答與比對關鍵字 |
| `data/exports/2026-12-09_T6多語問答與轉譯草稿.json` | 演示腳本產出的範例結果：印尼語移位問答、越南語飲水問答，及 Case_A01、Case_B02 兩筆中文照顧紀錄草稿 |
| `docs/程式及步驟.md` | 原始說明文件（痛點對應、系統流程、倫理與限制、執行步驟） |
| `index.html` | 瀏覽器版：不需安裝 Node.js，直接用瀏覽器開啟即可使用相同的問答與轉譯功能 |

## 使用方式 / 安裝步驟

本專案為零相依套件的 Node.js 程式，只需安裝 Node.js（建議 18 以上版本），不需執行 `npm install`。

1. 確認已安裝 Node.js：
   ```bash
   node --version
   ```
2. 進入本專案資料夾。
3. 執行演示：
   ```bash
   node scripts/runDemo.js
   ```
   或使用 npm 指令：
   ```bash
   npm run demo
   ```
4. 執行後會在終端機顯示印尼語 SOP 問答結果與兩筆中文照顧紀錄草稿，並將完整結果寫入 `data/exports/2026-12-09_T6多語問答與轉譯草稿.json`。

瀏覽器版使用方式：直接以瀏覽器開啟根目錄的 `index.html`，選擇回答語言、輸入問題後按下「查詢」即可；下方另有母語照顧描述轉中文草稿的功能。

## 技術棧

- Node.js（ES Modules，`node:fs` / `node:path` / `node:url` 內建模組）
- JavaScript（零第三方相依套件）
- JSON 知識庫（`data/sop_kb.json`，關鍵字比對檢索）
- 瀏覽器版：純 HTML + CSS + JavaScript（無框架、無建置步驟，知識庫以 JS 物件內嵌）

## 限制與注意事項

- 回答範圍僅限 `data/sop_kb.json` 內的機構 SOP；超出範圍的問題會回覆「請直接詢問現場資深照服員或護理師」。
- 本助理不提供醫療診斷；飲水嗆咳、吞嚥困難等徵兆應立即暫停並通知護理師評估。
- 母語轉中文的結果為草稿（`DRAFT`），須由本國督導或護理師審閱確認；翻譯內容須由督導定期抽樣檢核。

## 台語語音模組（Breeze 4 整合方向）

老人長照場域很多長輩習慣講台語。本專案規劃整合 **Breeze 4** 台語語音辨識（台大學生發起、聯發創新基地與聯發科教育基金會支持的台語 ASR 共創計畫）：在中／印尼／越南多語之外加入台語：長輩講台語提問或描述需求，辨識成文字後由多語照顧知識助理回答，補上在地語言這一塊。

- 計畫介紹：https://mashdigi.com/breeze-4-taiwanese-ai-project/
- **整合方式**：模型本體不塞進本 repo，改用 API 呼叫或官方下載連結取得模型後推論；本專案只負責錄音、接收辨識文字與後續處理。
- **狀態**：待 Breeze 4 釋出可用模型／API 後接上，目前功能不受影響。

## 展示與下載

- 線上展示（GitHub Pages）：https://tsengmo.github.io/t6-multilingual-care-assistant/
- 下載最新版（APK／EXE）：https://github.com/tsengmo/t6-multilingual-care-assistant/releases/latest
