import { getDB } from './index';
import type { HskLevel } from '../types/domain';
import type { UserDictionaryEntry } from './schema';
import { createId, nowIso } from '../types/common';
export async function createUserDictionaryEntry(input:{word:string;pinyin:string;meaningJa:string;partOfSpeech?:string;hskLevel?:HskLevel;exampleSentence?:string;memo?:string;createdFromAnalysisId?:string;createdFromSentence?:string}){ const db=await getDB(); const now=nowIso(); const e:UserDictionaryEntry={id:createId('userdict'),word:input.word,pinyin:input.pinyin,meaningJa:input.meaningJa,partOfSpeech:input.partOfSpeech,hskLevel:input.hskLevel??'outside',exampleSentence:input.exampleSentence,memo:input.memo,source:'manual',createdFromAnalysisId:input.createdFromAnalysisId,createdFromSentence:input.createdFromSentence,createdAt:now,updatedAt:now}; await db.put('userDictionary',e); return e; }
export async function getAllUserDictionaryEntries(){ return (await getDB()).getAll('userDictionary'); }
