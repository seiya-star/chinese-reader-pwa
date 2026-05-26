import type { AnalyzedToken } from '../../db/schema';
export function createSentencePinyin(tokens:AnalyzedToken[]){ return tokens.map(t=>t.pinyin??t.surface).join(' '); }
