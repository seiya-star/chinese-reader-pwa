import { getSettings } from '../../db/settings';
import { getAllWordCards } from '../../db/wordCards';
import type { AnalyzedSentence } from '../../db/schema';
import { createId } from '../../types/common';
import type { AnalyzeTextOptions, AnalyzeTextResult, SyntaxCandidate } from './types';
import { generateCardCandidates } from './cardCandidates';
import { loadMergedDictionary } from './dictionary';
import { normalizeText, validateText } from './normalizeText';
import { createSentencePinyin } from './pinyin';
import { splitIntoSentences } from './sentenceSplitter';
import { detectSyntaxCandidates } from './syntaxPatterns';
import { tokenizeSentence } from './tokenizer';
export async function analyzeText(inputText:string, options?:AnalyzeTextOptions):Promise<AnalyzeTextResult>{ const settings=await getSettings(); const normalized=normalizeText(inputText); validateText(normalized,settings.maxInputLength); const raws=splitIntoSentences(normalized); const dictionary=await loadMergedDictionary(); const existingCards=await getAllWordCards(); const sentences:AnalyzedSentence[]=raws.map(text=>{ const tokens=tokenizeSentence(text,dictionary); return {id:createId('sent'),text,pinyin:createSentencePinyin(tokens),tokens}; }); const syntaxCandidates=detectSyntaxCandidates(sentences); const syntaxRelatedWords=extractSyntaxRelatedWords(sentences,syntaxCandidates); const cardCandidates=generateCardCandidates({sentences,existingCards,settings:settings.autoCardSettings,sourceTextId:options?.sourceTextId,sourceTitle:options?.sourceTitle,syntaxRelatedWords}); return {originalText:normalized,textLength:normalized.length,sentences,cardCandidates,syntaxCandidates,totalWords:sentences.reduce((s,x)=>s+x.tokens.length,0),uniqueWords:new Set(sentences.flatMap(s=>s.tokens.map(t=>t.surface))).size,cardCreatedCount:0}; }
function extractSyntaxRelatedWords(sentences:AnalyzedSentence[], syntaxCandidates:SyntaxCandidate[]){ const ids=new Set(syntaxCandidates.map(c=>c.sentenceId)); return [...new Set(sentences.filter(s=>ids.has(s.id)).flatMap(s=>s.tokens.map(t=>t.surface)))]; }
