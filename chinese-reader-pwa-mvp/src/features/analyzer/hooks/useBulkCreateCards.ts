import { useCallback, useState } from 'react';
import type { AnalysisHistory } from '../../../db/schema';
import type { CardCandidate } from '../types';
import { bulkCreateCardsFromCandidates } from '../bulkCreateCardsFromCandidates';
export function useBulkCreateCards(){ const [loading,setLoading]=useState(false); const [error,setError]=useState<string|null>(null); const [lastResult,setLastResult]=useState<Awaited<ReturnType<typeof bulkCreateCardsFromCandidates>>|null>(null); const bulkCreate=useCallback(async(input:{history:AnalysisHistory;candidates:CardCandidate[]})=>{ setLoading(true); setError(null); try{ const r=await bulkCreateCardsFromCandidates(input); setLastResult(r); return r; }catch(e){ setError(e instanceof Error?e.message:'一括追加に失敗しました。'); return null; }finally{ setLoading(false); } },[]); return {loading,error,lastResult,bulkCreate}; }
