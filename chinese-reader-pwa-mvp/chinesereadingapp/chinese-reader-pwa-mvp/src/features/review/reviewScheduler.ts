import type { WordCard } from '../../db/schema';
import type { CardStatus, ReviewRating } from '../../types/domain';
import { addDays } from '../../types/common';
export function calculateNextReviewDate(rating:ReviewRating, successStreak:number, base=new Date()){ if(rating==='weak') return addDays(base,1); if(rating==='uncertain') return addDays(base,3); if(successStreak<=0) return addDays(base,7); if(successStreak===1) return addDays(base,14); return addDays(base,30); }
export function sortReviewCards(cards:WordCard[]){ const p:Record<CardStatus,number>={weak:0,reviewing:1,new:2,remembered:3}; return [...cards].sort((a,b)=>p[a.status]-p[b.status] || new Date(a.nextReviewAt).getTime()-new Date(b.nextReviewAt).getTime() || a.reviewCount-b.reviewCount); }
