import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerSopQuestion, translateCareNoteToZhDraft } from '../src/multilingualCare.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXPORT_DIR = path.resolve(__dirname, '../data/exports');
fs.mkdirSync(EXPORT_DIR, { recursive: true });

const qaId = answerSopQuestion('Bagaimana cara memindahkan lansia ke kursi roda?', 'id');
const qaVi = answerSopQuestion('Cách hỗ trợ cụ uống nước tránh sặc?', 'vi');

const draftId = translateCareNoteToZhDraft({
  lang: 'id',
  caseId: 'Case_A01',
  rawText: 'Lansia minum air 200ml, ke toilet 2 kali, kondisi stabil'
});

const draftVi = translateCareNoteToZhDraft({
  lang: 'vi',
  caseId: 'Case_B02',
  rawText: 'Cụ uống 150ml nước, đi vệ sinh 1 lần, tình trạng bình thường'
});

const outPath = path.join(EXPORT_DIR, '2026-12-09_T6多語問答與轉譯草稿.json');
fs.writeFileSync(outPath, JSON.stringify({ qaId, qaVi, drafts: [draftId, draftVi] }, null, 2), 'utf8');

console.log('=== T6 多語 SOP 問答 (印尼語) ===');
console.log(qaId.answerTargetLang);
console.log('\n=== T6 母語轉中文照顧紀錄草稿 ===');
console.log(draftId.zhCareLogDraft);
console.log(draftVi.zhCareLogDraft);
console.log('\n✅ 已匯出至：', outPath);
