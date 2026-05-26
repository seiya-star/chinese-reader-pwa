import { getDB } from './index';
import type { CardStatus, HskLevel } from '../types/domain';
import type { WordCard } from './schema';
import { createId, nowIso } from '../types/common';
import { getSettings } from './settings';
import { sortReviewCards } from '../features/review/reviewScheduler';
export type CreateWordCardInput={word:string;pinyin:string;meaningJa:string;partOfSpeech?:string;hskLevel:HskLevel;sourceSentence:string;sourceSentencePinyin?:string;sourceTitle?:string;sourceTextId?:string;exampleSentence?:string;exampleTranslationJa?:string;memo?:string;tags?:string[]};
export async function createWordCard(input:CreateWordCardInput){ const db=await getDB(); const now=nowIso(); const card:WordCard={id:createId('card'),word:input.word,pinyin:input.pinyin,meaningJa:input.meaningJa,partOfSpeech:input.partOfSpeech,hskLevel:input.hskLevel,sourceSentence:input.sourceSentence,sourceSentencePinyin:input.sourceSentencePinyin,sourceTitle:input.sourceTitle,sourceTextId:input.sourceTextId,exampleSentence:input.exampleSentence??input.sourceSentence,exampleTranslationJa:input.exampleTranslationJa,memo:input.memo,tags:input.tags??[],status:'new',reviewModeEnabled:{zhToJa:true,jaToZh:true},reviewCount:0,successStreak:0,failCount:0,nextReviewAt:now,speechText:input.word,createdAt:now,updatedAt:now}; await db.add('wordCards',card); return card; }
export async function getAllWordCards(){ return (await getDB()).getAll('wordCards'); }
export async function findWordCardsByWord(word:string){ return (await getDB()).getAllFromIndex('wordCards','word',word); }
export async function updateWordCard(id:string, patch:Partial<Omit<WordCard,'id'|'createdAt'>>){ const db=await getDB(); const cur=await db.get('wordCards',id); if(!cur) throw new Error('カードが見つかりません'); const u={...cur,...patch,id:cur.id,createdAt:cur.createdAt,updatedAt:nowIso()}; await db.put('wordCards',u); return u; }
export async function deleteWordCard(id:string){ await (await getDB()).delete('wordCards',id); }
export async function getTodayReviewCards(){ const db=await getDB(); const settings=await getSettings(); const all=await db.getAll('wordCards'); const now=Date.now(); const due=all.filter(c=>new Date(c.nextReviewAt).getTime()<=now); const sorted=sortReviewCards(due); return settings.dailyReviewGoal==='unlimited'? sorted : sorted.slice(0, settings.dailyReviewGoal); }
export async function getFreeReviewCards(filter?:{status?:CardStatus|'all'; hskLevel?:HskLevel|'all'}){ let cards=await getAllWordCards(); if(filter?.status&&filter.status!=='all') cards=cards.filter(c=>c.status===filter.status); if(filter?.hskLevel&&filter.hskLevel!=='all') cards=cards.filter(c=>c.hskLevel===filter.hskLevel); return sortReviewCards(cards); }
