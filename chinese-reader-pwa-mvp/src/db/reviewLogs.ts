import { getDB } from './index';
import { updateWordCard } from './wordCards';
import type { ReviewMode, ReviewRating } from '../types/domain';
import { createId } from '../types/common';
import { calculateNextReviewDate } from '../features/review/reviewScheduler';
export async function reviewWordCard(input:{cardId:string;reviewMode:ReviewMode;rating:ReviewRating}){ const db=await getDB(); const card=await db.get('wordCards',input.cardId); if(!card) throw new Error('カードが見つかりません'); const now=new Date(); const successStreak=input.rating==='remembered'?card.successStreak+1:0; const updated=await updateWordCard(card.id,{status:input.rating==='weak'?'weak':input.rating==='uncertain'?'reviewing':'remembered',reviewCount:card.reviewCount+1,successStreak,failCount:input.rating==='weak'?card.failCount+1:card.failCount,lastReviewedAt:now.toISOString(),nextReviewAt:calculateNextReviewDate(input.rating,card.successStreak,now).toISOString()}); await db.add('reviewLogs',{id:createId('review'),cardId:card.id,word:card.word,reviewMode:input.reviewMode,rating:input.rating,previousNextReviewAt:card.nextReviewAt,nextReviewAt:updated.nextReviewAt,reviewedAt:now.toISOString()}); return updated; }
