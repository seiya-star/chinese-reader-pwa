import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { TextInputPanel } from '../features/analyzer/components/TextInputPanel';
import { useAnalyzeText } from '../features/analyzer/hooks/useAnalyzeText';
export function AnalyzePage(){ const nav=useNavigate(); const {analyze,loading,error}=useAnalyzeText(); async function handle(text:string){ const h=await analyze({text}); if(h) nav(`/analysis/${h.id}`); } return <AppLayout activeTab="analyze" title="中文読解アシスタント"><div className="hero"><b>読みたい中文を、自分専用の復習教材に。</b></div><TextInputPanel onAnalyze={handle} isAnalyzing={loading} error={error}/></AppLayout>; }
