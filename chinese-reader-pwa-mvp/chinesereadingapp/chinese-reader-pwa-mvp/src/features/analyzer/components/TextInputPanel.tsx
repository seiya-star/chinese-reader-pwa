import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { useSettings } from '../../settings/hooks/useSettings';
export function TextInputPanel({onAnalyze,isAnalyzing,error}:{onAnalyze:(text:string)=>void;isAnalyzing?:boolean;error?:string|null}){ const [text,setText]=useState('虽然这个方法很简单，但是效果很好。
这件事对他的生活产生了很大的影响。'); const {settings}=useSettings(); const max=settings?.maxInputLength??1000; return <section className="panel"><h2>中文を貼り付け</h2><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="ここに中文を貼り付け" rows={8}/><div className={text.length>max?'counter danger':'counter'}>{text.length} / {max}</div>{error&&<p className="error">{error}</p>}<Button disabled={isAnalyzing} onClick={()=>onAnalyze(text)}>{isAnalyzing?'分析中...':'分析する'}</Button></section>; }
