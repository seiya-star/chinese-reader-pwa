import { useCallback, useState } from 'react';
import { analyzeAndSave } from '../analyzeAndSave';
import type { AnalysisHistory } from '../../../db/schema';
export function useAnalyzeText(){ const [history,setHistory]=useState<AnalysisHistory|null>(null); const [loading,setLoading]=useState(false); const [error,setError]=useState<string|null>(null); const analyze=useCallback(async(input:{text:string;title?:string;memo?:string})=>{ setLoading(true); setError(null); try{ const h=await analyzeAndSave(input); setHistory(h); return h; }catch(e){ setError(e instanceof Error?e.message:'分析に失敗しました。'); return null; }finally{ setLoading(false); } },[]); return {history,loading,error,analyze}; }
