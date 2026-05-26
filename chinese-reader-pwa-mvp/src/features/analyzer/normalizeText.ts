import type { MaxInputLength } from '../../types/domain';
export function normalizeText(text:string){ return text.replace(/　/g,' ').replace(/[ 	]+/g,' ').replace(/
{3,}/g,'

').trim(); }
export function validateText(text:string, max:MaxInputLength){ if(!text.trim()) throw new Error('中文を入力してください。'); if(text.length>max) throw new Error(`入力は${max}字以内にしてください。`); }
