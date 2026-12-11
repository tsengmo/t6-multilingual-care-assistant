/**
 * T6 新進與外籍照服員多語照顧知識助理
 * 對應痛點：痛點 20（新進與外籍照服員傳承）
 * 支援語言：繁體中文 (zh)、印尼語 (id)、越南語 (vi)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOP_PATH = path.resolve(__dirname, '../data/sop_kb.json');

export function loadSopKb() {
  return JSON.parse(fs.readFileSync(SOP_PATH, 'utf8'));
}

/**
 * 依機構 SOP 回答多語照顧問題（僅限教材範圍，不作醫療診斷）
 */
export function answerSopQuestion(query, lang = 'id') {
  const kb = loadSopKb();
  const qLower = String(query).toLowerCase();
  const hit = kb.find((item) => item.keywords.some((k) => qLower.includes(k.toLowerCase())));

  if (!hit) {
    return {
      found: false,
      message: '此問題超出機構既有 SOP 教材範圍，請直接詢問現場資深照服員或護理師。',
      disclaimer: '本助理僅回答經審閱之機構 SOP，不提供醫療診斷。'
    };
  }

  return {
    found: true,
    sopId: hit.id,
    topic: hit.topic,
    answerZh: hit.zh,
    answerTargetLang: lang === 'vi' ? hit.vi : lang === 'id' ? hit.id_lang : hit.zh,
    disclaimer: '本助理僅回答經審閱之機構 SOP，翻譯內容須由督導定期抽樣檢核。'
  };
}

/**
 * 將外籍照服員母語描述轉譯為標準中文照顧紀錄草稿
 */
export function translateCareNoteToZhDraft({ lang, rawText, caseId = 'Case_A01' }) {
  const text = String(rawText).trim();
  const translatedParts = [];

  const waterMatch = text.match(/(\d+)\s*(?:ml|cc)/i);
  if (waterMatch) translatedParts.push(`協助飲水 ${waterMatch[1]}ml`);
  if (/(toilet|kamar mandi|vệ sinh)/i.test(text)) {
    const toiletCount = text.match(/(\d+)\s*(?:kali|lần)/i);
    translatedParts.push(`如廁 ${toiletCount ? toiletCount[1] : '1'} 次`);
  }
  if (/(makan|ăn)/i.test(text)) translatedParts.push('協助進食完成');
  if (/(stabil|bình thường|tốt)/i.test(text)) translatedParts.push('精神與狀況穩定');

  const summary =
    translatedParts.length > 0
      ? translatedParts.join('，')
      : `（待人工對照原文補充）${text}`;

  return {
    sourceLang: lang,
    caseId,
    originalText: text,
    zhCareLogDraft: `${caseId}：${summary}。`,
    reviewStatus: 'DRAFT（外語轉譯草稿，須由本國督導或護理師審閱確認）'
  };
}
