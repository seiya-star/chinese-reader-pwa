import type { AnalyzedSentence } from '../../db/schema';
import type { PatternType } from '../../types/domain';
import { createId } from '../../types/common';
import type { SyntaxCandidate, SyntaxCandidateConfidence } from './types';
type PatternRule={type:PatternType;nameJa:string;explanationJa:string;confidence:SyntaxCandidateConfidence;match:(s:string)=>boolean};
const rules:PatternRule[]=[
{type:'yinwei_suoyi',nameJa:'因为……所以……',explanationJa:'「因为A，所以B」は「Aなので、Bだ」という原因・結果を表す構文です。',confidence:'high',match:s=>s.includes('因为')&&s.includes('所以')},
{type:'suiran_danshi',nameJa:'虽然……但是……',explanationJa:'「虽然A，但是B」は「Aではあるが、しかしB」という逆接を表す構文です。',confidence:'high',match:s=>s.includes('虽然')&&s.includes('但是')},
{type:'ruguo_jiu',nameJa:'如果……就……',explanationJa:'「如果A，就B」は「もしAなら、Bする」という仮定条件を表します。',confidence:'high',match:s=>s.includes('如果')&&s.includes('就')},
{type:'ba',nameJa:'把構文',explanationJa:'「把 + 目的語 + 動詞句」は、目的語に対する処置や結果を表す構文です。',confidence:'medium',match:s=>s.includes('把')},
{type:'bei',nameJa:'被構文',explanationJa:'「被」は受け身を表します。',confidence:'medium',match:s=>s.includes('被')},
{type:'bi',nameJa:'比構文',explanationJa:'「A比B〜」は比較を表します。',confidence:'medium',match:s=>s.includes('比')},
{type:'shi_de',nameJa:'是……的',explanationJa:'「是……的」は強調構文の可能性があります。',confidence:'low',match:s=>s.includes('是')&&s.includes('的')},
{type:'yue_yue',nameJa:'越……越……',explanationJa:'「越A越B」は「AすればするほどB」を表します。',confidence:'high',match:s=>count(s,'越')>=2}
];
export function detectSyntaxCandidates(sentences:AnalyzedSentence[]):SyntaxCandidate[]{ const out:SyntaxCandidate[]=[]; for(const sent of sentences){ for(const r of rules){ if(r.match(sent.text)) out.push({id:createId('syntax'),patternType:r.type,patternNameJa:r.nameJa,sentenceId:sent.id,matchedText:sent.text,explanationJa:r.explanationJa,confidence:r.confidence,status:'detected'}); } } return out; }
function count(text:string,kw:string){ return text.split(kw).length-1; }
