import { useEffect, useRef, useState } from 'react';

const ITEMS=[
 {id:'hippocampus',emoji:'🧠',name:'Hippocampus'},
 {id:'prefrontal',emoji:'🎯',name:'Prefrontal cortex'},
 {id:'amygdala',emoji:'⚡',name:'Amygdala'},
 {id:'cerebellum',emoji:'🔄',name:'Cerebellum'},
 {id:'neurons',emoji:'✨',name:'Neurons'},
];

export function Memory(){
 const [sequence,setSequence]=useState<string[]>([]);
 const [userSeq,setUserSeq]=useState<string[]>([]);
 const [active,setActive]=useState<string|null>(null);
 const [score,setScore]=useState(0);
 const [best,setBest]=useState(0);
 const [status,setStatus]=useState<'idle'|'showing'|'input'|'correct'|'wrong'>('idle');
 const [level,setLevel]=useState(1);
 const timers=useRef<number[]>([]);
 const clearTimers=()=>{timers.current.forEach(timer=>{window.clearTimeout(timer);window.clearInterval(timer)});timers.current=[]};

 useEffect(()=>()=>clearTimers(),[]);

 const showSequence=(seq:string[])=>{
  clearTimers();let index=0;
  const interval=window.setInterval(()=>{
   if(index<seq.length){
    const current=seq[index];setActive(current);
    const off=window.setTimeout(()=>setActive(null),420);timers.current.push(off);
    index++;
   }else{
    window.clearInterval(interval);
    setStatus('input');
   }
  },650);
  timers.current.push(interval);
 };

 const startGame=()=>{
  clearTimers();
  const first=ITEMS[Math.floor(Math.random()*ITEMS.length)].id;
  setSequence([first]);setUserSeq([]);setScore(0);setLevel(1);setActive(null);setStatus('showing');
  showSequence([first]);
 };

 const handleClick=(id:string)=>{
  if(status!=='input')return;
  const next=[...userSeq,id];setUserSeq(next);
  if(next.length!==sequence.length)return;
  const correct=next.every((value,index)=>value===sequence[index]);
  if(!correct){setStatus('wrong');return}
  setStatus('correct');
  const newScore=score+sequence.length;setScore(newScore);setBest(value=>Math.max(value,newScore));
  const nextLevel=window.setTimeout(()=>{
   const extra=ITEMS[Math.floor(Math.random()*ITEMS.length)].id;
   const newSequence=[...sequence,extra];
   setSequence(newSequence);setUserSeq([]);setLevel(value=>value+1);setStatus('showing');
   showSequence(newSequence);
  },900);
  timers.current.push(nextLevel);
 };

 const reset=()=>{clearTimers();setSequence([]);setUserSeq([]);setActive(null);setStatus('idle');setScore(0);setLevel(1)};

 return <div className="page"><div className="container" style={{maxWidth:680}}>
  <div className="page-intro"><span className="eyebrow">MEMORY CHALLENGE</span><h1>Memory game</h1></div>
  <p style={{marginBottom:24}}>Watch the sequence of brain-part symbols, then repeat it in the same order. Each round adds one more step.</p>
  <div className="card" style={{textAlign:'center',marginBottom:24}}>
   <div className="memory-stats"><div><strong>Level</strong><span>{level}</span></div><div><strong>Score</strong><span>{score}</span></div><div><strong>Best</strong><span>{best}</span></div></div>
   <div className="memory-grid">{ITEMS.map(item=><button key={item.id} className={`memory-tile ${active===item.id?'memory-tile-active':''}`} onClick={()=>handleClick(item.id)} disabled={status!=='input'} aria-label={item.name}>{item.emoji}<small>{item.name}</small></button>)}</div>
   <p className="memory-status" aria-live="polite">{status==='idle'&&'Press start when you are ready.'}{status==='showing'&&'Watch carefully…'}{status==='input'&&`Your turn · ${userSeq.length} of ${sequence.length}`}{status==='correct'&&'Correct! Get ready for the next level.'}{status==='wrong'&&'That sequence did not match. Give it another try.'}</p>
  </div>
  <div className="page-actions" style={{marginBottom:24}}>{status==='idle'||status==='wrong'?<button className="btn btn-primary" onClick={startGame}>{status==='wrong'?'Try again':'Start game ↗'}</button>:null}{status!=='idle'&&<button className="btn btn-ghost" onClick={reset}>Reset game</button>}</div>
  <div className="card"><h3>How this connects to learning</h3><p style={{fontSize:'.9rem'}}>Remembering a sequence involves several brain systems, including the hippocampus. Recalling and practicing information can help strengthen memory over time.</p></div>
 </div></div>;
}