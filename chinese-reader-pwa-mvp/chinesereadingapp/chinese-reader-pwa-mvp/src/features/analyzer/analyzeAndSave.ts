import { createAnalysisHistory } from '../../db/analysisHistories';
import type { AnalysisHistory } from '../../db/schema';
import type { AnalyzeAndSaveInput } from './types';
import { analyzeText } from './analyzeText';
export async function analyzeAndSave(input:AnalyzeAndSaveInput):Promise<AnalysisHistory>{ const result=await analyzeText(input.text,{sourceTitle:input.title}); return createAnalysisHistory({title:input.title,originalText:result.originalText,sentences:result.sentences,cardCandidates:result.cardCandidates,syntaxCandidates:result.syntaxCandidates,totalWords:result.totalWords,uniqueWords:result.uniqueWords,cardCreatedCount:0,memo:input.memo}); }
