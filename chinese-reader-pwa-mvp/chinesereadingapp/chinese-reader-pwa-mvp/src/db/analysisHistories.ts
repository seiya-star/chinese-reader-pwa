import { getDB } from './index';
import type { AnalysisHistory, AnalyzedSentence } from './schema';
import type { CardCandidate, SyntaxCandidate } from '../features/analyzer/types';
import { createId, nowIso } from '../types/common';
export type CreateAnalysisHistoryInput={title?:string; originalText:string; sentences:AnalyzedSentence[]; cardCandidates:CardCandidate[]; syntaxCandidates:SyntaxCandidate[]; totalWords:number; uniqueWords:number; cardCreatedCount?:number; memo?:string};
export async function createAnalysisHistory(input:CreateAnalysisHistoryInput){ const db=await getDB(); const now=nowIso(); const h:AnalysisHistory={id:createId('analysis'),title:input.title??createDefaultAnalysisTitle(input.originalText),originalText:input.originalText,textLength:input.originalText.length,sentences:input.sentences,cardCandidates:input.cardCandidates,syntaxCandidates:input.syntaxCandidates,totalWords:input.totalWords,uniqueWords:input.uniqueWords,cardCreatedCount:input.cardCreatedCount??0,memo:input.memo,analyzedAt:now,updatedAt:now}; await db.add('analysisHistories',h); return h; }
export async function getAnalysisHistoryById(id:string){ return (await getDB()).get('analysisHistories',id); }
export async function getAllAnalysisHistories(){ const hs=await (await getDB()).getAll('analysisHistories'); return hs.sort((a,b)=>new Date(b.analyzedAt).getTime()-new Date(a.analyzedAt).getTime()); }
export async function updateAnalysisHistory(id:string, patch:Partial<Omit<AnalysisHistory,'id'|'analyzedAt'>>){ const db=await getDB(); const cur=await db.get('analysisHistories',id); if(!cur) throw new Error('分析履歴が見つかりません'); const u={...cur,...patch,id:cur.id,analyzedAt:cur.analyzedAt,updatedAt:nowIso()}; await db.put('analysisHistories',u); return u; }
export async function deleteAnalysisHistory(id:string){ await (await getDB()).delete('analysisHistories',id); }
function createDefaultAnalysisTitle(text:string){ const t=text.trim().replace(/\s+/g,''); const p=t.slice(0,16); return p ? (p.length<t.length?`${p}...`:p) : '無題の分析'; }
