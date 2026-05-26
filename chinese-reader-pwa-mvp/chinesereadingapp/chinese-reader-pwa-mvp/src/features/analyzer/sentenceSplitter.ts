export function splitIntoSentences(text:string){ const normalized=text.replace(/
/g,'
').replace(//g,'
').trim(); const result:string[]=[]; let buf=''; for(const ch of normalized){ buf+=ch; if('。！？!?；;
'.includes(ch)){ const s=buf.trim(); if(s) result.push(s); buf=''; } } const rest=buf.trim(); if(rest) result.push(rest); return result; }
