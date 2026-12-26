/* VILLA PELÓN · núcleo local 0.13 */
(function(){
"use strict";
const storage={
 getItem(key){try{return window.localStorage.getItem(key)}catch(e){return null}},
 setItem(key,value){try{window.localStorage.setItem(key,String(value));return true}catch(e){return false}},
 removeItem(key){try{window.localStorage.removeItem(key);return true}catch(e){return false}}
};
function shuffle(list,seed){
 const out=Array.from(list);let state=Number(seed)||0;
 const random=()=>{if(!state)return Math.random();state=(state*1664525+1013904223)>>>0;return state/4294967296};
 for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out;
}
function dateSeed(date){
 const d=date||new Date();const key=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
 let h=2166136261;for(let i=0;i<key.length;i++){h^=key.charCodeAt(i);h=Math.imul(h,16777619)}
 return h>>>0;
}
function dailyShuffle(list,date){return shuffle(list,dateSeed(date))}
function validate(content){
 const ids=content.map(x=>x.id);return {facts:content.length,uniqueIds:new Set(ids).size===ids.length,missingIds:ids.filter(x=>!x)};
}
const excludedTopics=new RegExp("partidos?\\s+pol[ií]tic[oa]s?|pol[ií]tic[oa]s?|candidat[oa]s?|elecciones?|campañas?\\s+(pol[ií]ticas?|electorales?)|propaganda|polic[ií]as?|policial(?:es)?|delitos?|robos?|accidentes?|violencia|denuncias?\\s+penales|corrupci[oó]n|politics|political\\s+parties?|candidates?|elections?|campaigns?|police|crimes?|theft|accidents?|violence|partidos?\\s+pol[ií]ticos?|candidatos?|elei[cç][oõ]es?|pol[ií]cia|crimes?|acidentes?|viol[eê]ncia|partis\\s+politiques|politique|candidats?|[eé]lections?|police|crimes?|accidents?|violence","i");
function isFamilyQuestion(q){
 if(!q||typeof q.q!=="string"||!Array.isArray(q.options)||q.options.length!==4)return false;
 if(q.options.filter(o=>o&&o.correct===true).length!==1)return false;
 if(!q.options.every(o=>o&&typeof o.text==="string"&&o.text.trim()&&typeof o.feedback==="string"&&o.feedback.trim()))return false;
 if(new Set(q.options.map(o=>o.text.trim().toLocaleLowerCase())).size!==4)return false;
 const wording=[q.q,...q.options.map(o=>o.text),...q.options.map(o=>o.feedback)].join(" ");
 return !excludedTopics.test(wording);
}
function filterFamilyQuestions(items){return items.filter(isFamilyQuestion)}
window.VillaCore=Object.freeze({storage,shuffle,dailyShuffle,dateSeed,validate,isFamilyQuestion,filterFamilyQuestions,version:"0.14"});
})();