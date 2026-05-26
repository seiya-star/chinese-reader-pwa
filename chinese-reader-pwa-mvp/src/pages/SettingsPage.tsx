import { AppLayout } from '../components/layout/AppLayout';
import { useSettings } from '../features/settings/hooks/useSettings';
import type { MaxInputLength } from '../types/domain';
export function SettingsPage(){ const {settings,updateSettings}=useSettings(); if(!settings) return <AppLayout activeTab="settings" title="設定"><p>読み込み中...</p></AppLayout>; return <AppLayout activeTab="settings" title="設定"><section className="panel"><h2>分析設定</h2><p>文字数上限</p><div className="seg">{([500,1000,2000,3000] as MaxInputLength[]).map(n=><button key={n} className={settings.maxInputLength===n?'active':''} onClick={()=>updateSettings({maxInputLength:n})}>{n}</button>)}</div></section><section className="panel"><h2>復習設定</h2><p>1日の復習目標: {settings.dailyReviewGoal}</p></section></AppLayout>; }
