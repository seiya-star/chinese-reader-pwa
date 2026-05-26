import { useEffect, useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { getTodayReviewCards } from '../db/wordCards';
import { reviewWordCard } from '../db/reviewLogs';
import type { WordCard } from '../db/schema';
import type { ReviewRating } from '../types/domain';
import { Button } from '../components/ui/Button';
export function ReviewPage(){ const [cards,setCards]=useState<WordCard[]>([]); const [i,setI]=useState(0); const [show,setShow]=useState(false); useEffect(()=>{getTodayReviewCards().then(setCards)},[]); const card=cards[i]; async function rate(r:ReviewRating){ if(!card) return; await reviewWordCard({cardId:card.id,reviewMode:'zhToJa',rating:r}); setShow(false); setI(x=>x+1); } return <AppLayout activeTab="review" title="復習">{!card?<section className="panel"><p>今日の復習は完了、またはカードがありません。</p></section>:<section className="panel review"><p>{i+1} / {cards.length}</p><h2>{card.word}</h2>{show&&<div><p>{card.pinyin}</p><p>{card.meaningJa}</p><p>{card.exampleSentence}</p></div>}{!show?<Button onClick={()=>setShow(true)}>答えを見る</Button>:<div className="actions"><Button onClick={()=>rate('weak')}>苦手</Button><Button onClick={()=>rate('uncertain')}>まだ不安</Button><Button onClick={()=>rate('remembered')}>覚えた</Button></div>}</section>}</AppLayout>; }
