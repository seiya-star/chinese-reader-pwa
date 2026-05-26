import type { DictionarySource, HskLevel } from '../../types/domain';
import { getAllUserDictionaryEntries } from '../../db/userDictionary';
import { builtInDictionary } from './builtInDictionary';
export type DictionaryEntry={word:string;pinyin:string;meaningJa:string;partOfSpeech?:string;hskLevel:HskLevel;source:Exclude<DictionarySource,'unknown'>};
export type DictionaryIndex={byWord:Map<string,DictionaryEntry>; maxWordLength:number};
export function createDictionaryIndex(entries:DictionaryEntry[]):DictionaryIndex{ const byWord=new Map<string,DictionaryEntry>(); let maxWordLength=1; for(const e of entries){ byWord.set(e.word,e); maxWordLength=Math.max(maxWordLength,e.word.length); } return {byWord,maxWordLength}; }
export async function loadMergedDictionary(){ const users=await getAllUserDictionaryEntries(); const map=new Map<string,DictionaryEntry>(); for(const e of builtInDictionary) map.set(e.word,e); for(const e of users) map.set(e.word,{word:e.word,pinyin:e.pinyin,meaningJa:e.meaningJa,partOfSpeech:e.partOfSpeech,hskLevel:e.hskLevel,source:'user'}); return createDictionaryIndex([...map.values()]); }
