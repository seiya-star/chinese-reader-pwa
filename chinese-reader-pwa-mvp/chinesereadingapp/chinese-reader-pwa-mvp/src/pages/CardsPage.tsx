import { useEffect, useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { getAllWordCards } from '../db/wordCards';
import type { WordCard } from '../db/schema';
export function CardsPage(){ const [cards,setCards]=useState<WordCard[]>([]); useEffect(()=>{getAllWordCards().then(setCards)},[]); return <AppLayout activeTab="cards" title="単語カード"><section className="panel">{cards.length===0?<p>まだカードがありません。</p>:cards.map(c=><div className="list-item" key={c.id}><b>{c.word}</b> <small>HSK {c.hskLevel}</small><p>{c.pinyin} / {c.meaningJa}</p><small>次回: {new Date(c.nextReviewAt).toLocaleDateString()}</small></div>)}</section></AppLayout>; }
