import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { useAnalysisHistory } from '../features/analyzer/hooks/useAnalysisHistory';
export function HistoryPage(){ const {histories,loadAll}=useAnalysisHistory(); useEffect(()=>{loadAll()},[loadAll]); return <AppLayout activeTab="history" title="分析履歴"><section className="panel">{histories.length===0?<p>履歴はありません。</p>:histories.map(h=><Link className="list-item" key={h.id} to={`/analysis/${h.id}`}><b>{h.title}</b><p>{h.textLength}字 / 候補{h.cardCandidates.length} / 追加{h.cardCreatedCount}</p><small>{new Date(h.analyzedAt).toLocaleString()}</small></Link>)}</section></AppLayout>; }
