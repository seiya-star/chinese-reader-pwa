import type { AnalysisHistory } from '../../../db/schema';
export function AnalysisSummary({history}:{history:AnalysisHistory}){ const unknown=history.cardCandidates.filter(c=>c.status==='needsManualInput').length; return <div className="summary">{history.textLength}字 / {history.totalWords}語 / 候補{history.cardCandidates.length}件 / unknown{unknown}件 / 構文{history.syntaxCandidates.length}件</div>; }
