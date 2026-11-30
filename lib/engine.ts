import {jokes} from './jokes';
import {battleBars,battleCombos,battleIntros,battleOutros} from './battle';
import type {Answer,Tag} from './questions';
export type Level=0|1|2;
export const levels=['Mild','Savage','Unhinged'];
const openers=['The investigation is complete.','The evidence is unusually entertaining.','Your habits have been called to the stand.','We have reviewed the footage.'];
const endings=['Case closed. Please restart your routine.','Your next assignment: actually start.','The committee recommends fewer side quests.','Thank you for participating in this extremely unnecessary audit.'];
function recentLines():string[]{try{const v:unknown=JSON.parse(localStorage.getItem('roast-recent')||'[]');return Array.isArray(v)?v.filter((s):s is string=>typeof s==='string'):[]}catch{return []}}
function fresh(lines:string[]){const recent=recentLines();const unused=lines.filter(x=>!recent.includes(x));if(unused.length)return unused;const oldest=Math.min(...lines.map(x=>recent.lastIndexOf(x)));return lines.filter(x=>recent.lastIndexOf(x)===oldest)}
function remember(lines:string[]){try{localStorage.setItem('roast-recent',JSON.stringify([...recentLines(),...lines].slice(-100)))}catch{}}
function pick(lines:string[]){const pool=fresh(lines);const line=pool[Math.floor(Math.random()*pool.length)];remember([line]);return line;}
function shuffled<T>(items:T[]):T[]{const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function answerTags(answers:Answer[]):Tag[]{return [...new Set(answers.map(a=>a.tag))]}
function battleGroups(answers:Answer[],level:1|2):string[][]{
 const tags=answerTags(answers),idx=level===1?0:1;
 const groups:string[][]=[];
 const matching=shuffled(battleCombos.filter(c=>c.tags.every(t=>tags.includes(t))));
 const combo=matching.find(c=>c.tags.includes(tags[0]))||matching[0];
 if(combo)groups.push(combo.lines[idx]);
 const priority=tags.slice(0,2).filter(t=>!combo?.tags.includes(t));
 const remaining=[...priority,...shuffled(tags.filter(t=>!combo?.tags.includes(t)&&!priority.includes(t)))];
 for(const tag of remaining.slice(0,3-groups.length))groups.push(battleBars[tag][idx]);
 return [battleIntros[idx],...groups,battleOutros[idx]].map(fresh);
}
function formatBattle(lines:string[]):string{
 // A compact verse: keep complete couplets and reserve space for the closing punch.
 const intro=lines[0],outro=lines[lines.length-1],verses=lines.slice(1,-1);
 while(verses.length>1&&[intro,...verses,outro].join(' ').split(/\s+/).length>80)verses.pop();
 return [intro,...verses,outro].join('\n\n');
}
export function classic(answers:Answer[],level:Level):string{
 if(level!==0){const chosen=battleGroups(answers,level).map(g=>g[Math.floor(Math.random()*g.length)]);const text=formatBattle(chosen);remember(chosen.filter(x=>text.includes(x)));return text;}
 const tags=answerTags(answers);
 const observations=shuffled(tags).slice(0,3).map(t=>pick(jokes[t][0]));
 const combo=tags.includes('list')&&tags.includes('delay')?'Your planner and procrastination have signed a long-term partnership.':tags.includes('night')&&tags.includes('alarm')?'Your midnight productivity and morning alarms are locked in a scheduling dispute.':null;
 if(combo){if(observations.length===3)observations[2]=combo;else observations.push(combo)}
 return [pick(openers),...observations,pick(endings)].join(' ');
}
let ai=false;let progress=(s:string)=>{};let engine:Awaited<ReturnType<typeof import('@mlc-ai/web-llm').CreateWebWorkerMLCEngine>>|undefined;let worker:Worker|undefined;
export function configureAI(enabled:boolean,onProgress:(s:string)=>void){ai=enabled;progress=onProgress;}
async function complete(system:string,answers:Answer[],level:Level):Promise<string>{
 if(!('gpu' in navigator))throw Error('WebGPU unavailable');
 const mlc=await import('@mlc-ai/web-llm');
 const model=mlc.prebuiltAppConfig.model_list.find(m=>/Llama-3\.2-1B-Instruct.*q4f16/i.test(m.model_id));
 if(!model)throw Error('No compatible prebuilt model');
 if(!engine){
  worker=new Worker(new URL('./worker.ts',import.meta.url),{type:'module'});
  try{engine=await mlc.CreateWebWorkerMLCEngine(worker,model.model_id,{initProgressCallback:r=>progress(r.text)});}
  catch(e){worker.terminate();worker=undefined;throw e}
 }
 const stream=await engine.chat.completions.create({messages:[{role:'system',content:system},{role:'user',content:JSON.stringify({answers:answers.map(a=>a.text),level:levels[level]})}],stream:true,max_tokens:120,temperature:0.4});
 let text='';let chunks=0;for await(const chunk of stream){text+=chunk.choices[0]?.delta?.content||'';progress('Composing locally… '+(++chunks)+' steps');}
 return text.trim();
}
export async function generateRoast(answers:Answer[],level:Level):Promise<{text:string;mode:'Classic'|'AI'}>{
 if(ai){try{
  if(level!==0){
   // The model selects reviewed couplets, never writes text directly to the UI.
   const groups=battleGroups(answers,level);
   const raw=await complete('Pick exactly one zero-based index from each group of original battle-rap lines. Return ONLY a JSON array of integers, with no markdown or explanations. For example, for three groups: [0,1,0]. Choose the lines that best match the quiz answers. Keep the group order. Groups: '+JSON.stringify(groups),answers,level);
   const indices:unknown=JSON.parse(raw);
   if(!Array.isArray(indices)||indices.length!==groups.length||!indices.every((n,i)=>Number.isInteger(n)&&n>=0&&n<groups[i].length))throw Error('Invalid battle selection');
   const chosen=groups.map((g,i)=>g[indices[i]]);const text=formatBattle(chosen);remember(chosen.filter(x=>text.includes(x)));return {text,mode:'AI'};
  }
  const candidates=[...openers,...answers.flatMap(a=>jokes[a.tag][0]),...endings];
  const text=await complete('Select 3 to 5 exact sentences from the approved lines. Do not change wording. Target habits only. No personal traits, threats, sexual content or private information. Maximum 80 words. Approved lines: '+JSON.stringify(candidates),answers,level);
  const sentences=text.match(/[^.!?]+[.!?]+/g)?.map(s=>s.trim())||[];
  if(sentences.length>=3&&sentences.length<=5&&sentences.join(' ')===text&&text.split(/\s+/).length<=80&&sentences.every(s=>candidates.includes(s))){remember(sentences);return {text,mode:'AI'};}
  throw Error('Output did not pass review');
 }catch{progress('Local AI unavailable or output rejected. Using Classic.');}}
 return {text:classic(answers,level),mode:'Classic'};
}
