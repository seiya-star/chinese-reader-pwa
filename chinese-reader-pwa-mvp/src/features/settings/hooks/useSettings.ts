import { useCallback, useEffect, useState } from 'react';
import { getSettings, updateSettings as save } from '../../../db/settings';
import type { AppSettings } from '../../../db/schema';
export function useSettings(){ const [settings,setSettings]=useState<AppSettings|null>(null); const [loading,setLoading]=useState(true); const load=useCallback(async()=>{ setLoading(true); setSettings(await getSettings()); setLoading(false); },[]); const updateSettings=useCallback(async(patch:Partial<Omit<AppSettings,'id'|'createdAt'>>)=>{ const u=await save(patch); setSettings(u); return u; },[]); useEffect(()=>{load();},[load]); return {settings,loading,reload:load,updateSettings}; }
