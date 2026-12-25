import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const EVEN_ODD_INPUTS = [0,1,2,3,4,5,6,7,8,9];
const EVEN_ODD_LABELS: Record<number,number> = {0:1,1:0,2:1,3:0,4:1,5:0,6:1,7:0,8:1,9:0};
const HIGH_LOW_INPUTS = [0,1,2,3,4,5,6,7,8,9];
const HIGH_LOW_LABELS: Record<number,number> = {0:0,1:0,2:0,3:0,4:0,5:1,6:1,7:1,8:1,9:1};
const PATTERN_INPUTS = [0,1,2,3,4,5,6,7];
const PATTERN_LABELS: Record<number,number> = {0:1,1:0,2:1,3:0,4:1,5:0,6:1,7:0};
type TaskKey = 'even'|'high'|'pattern';
const TASKS: Record<TaskKey,{name:string;desc:string;inputs:number[];labels:Record<number,number>;posLabel:string;negLabel:string}> = {
 even:{name:'Even or Odd',desc:'Learn which numbers are even.',inputs:EVEN_ODD_INPUTS,labels:EVEN_ODD_LABELS,posLabel:'Even',negLabel:'Odd'},
 high:{name:'High or Low',desc:'Learn which numbers are 5 or higher.',inputs:HIGH_LOW_INPUTS,labels:HIGH_LOW_LABELS,posLabel:'High',negLabel:'Low'},
 pattern:{name:'Pattern Match',desc:'Learn an alternating pattern (1,0,1,0...).',inputs:PATTERN_INPUTS,labels:PATTERN_LABELS,posLabel:'Match',negLabel:'No match'},
};

export function Train() {
 const [task,setTask]=useState<TaskKey>('even');
 const [trained,setTrained]=useState(false);
 const [step,setStep]=useState(0);
 const [accuracy,setAccuracy]=useState(0);
 const [speed,setSpeed]=useState(300);
 const [userLabels,setUserLabels]=useState<Record<number,number>>({});
 const [userAccuracy,setUserAccuracy]=useState(0);
 const [completedTasks,setCompletedTasks]=useState<TaskKey[]>([]);
 const t=TASKS[task];

 useEffect(()=>{
  if(!trained || step>=10) return;
  const timer=window.setTimeout(()=>{
   setStep(current=>{
    const next=Math.min(10,current+1);
    setAccuracy(next*10);
    if(next===10) setCompletedTasks(prev=>prev.includes(task)?prev:[...prev,task]);
    return next;
   });
  },speed);
  return ()=>window.clearTimeout(timer);
 },[trained,step,speed,task]);

 const train=()=>{setTrained(true);setStep(0);setAccuracy(0)};
 const reset=()=>{setTrained(false);setStep(0);setAccuracy(0);setUserLabels({});setUserAccuracy(0)};
 const switchTask=(key:TaskKey)=>{reset();setTask(key)};
 const labelExample=(n:number,label:number)=>{
  const next={...userLabels,[n]:label};setUserLabels(next);
  const keys=Object.keys(next);
  const correct=keys.filter(key=>next[Number(key)]===t.labels[Number(key)]).length;
  setUserAccuracy(Math.round(correct/keys.length*100));
 };
 const allLabeled=Object.keys(userLabels).length===t.inputs.length;
 const running=trained&&step<10;

 return <div className="page"><div className="container">
  <div className="page-intro"><span className="eyebrow">THE MINI AI LAB</span><h1>Train an AI to think</h1></div>
  <p style={{marginBottom:32}}>AI learns patterns from examples. Pick a task, watch a simple training simulation, or label examples yourself to see how data shapes a model.</p>
  <div className="card" style={{marginBottom:24}}>
   <h2>Pick a task</h2><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
    {(Object.keys(TASKS) as TaskKey[]).map(key=><button key={key} className={`btn ${task===key?'btn-primary':'btn-ghost'}`} onClick={()=>switchTask(key)} aria-pressed={task===key}>{TASKS[key].name}{completedTasks.includes(key)?' ✓':''}</button>)}
   </div><p style={{fontSize:'.9rem',marginTop:12}}>{t.desc}</p>
  </div>
  <div className="card" style={{marginBottom:24}}>
   <h3>Training speed</h3><div style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap'}}>
    <label htmlFor="training-speed" style={{fontSize:'.85rem'}}>Fast</label>
    <input id="training-speed" type="range" min={100} max={800} step={100} value={speed} onChange={event=>setSpeed(Number(event.target.value))} style={{flex:1,minWidth:120}} />
    <span style={{fontSize:'.85rem'}}>Slow</span><strong style={{minWidth:85,textAlign:'right'}}>{speed<=200?'Fast':speed<=500?'Normal':'Slow'} · {speed}ms</strong>
   </div>
  </div>
  <div className="card" style={{marginBottom:24}}>
   <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap'}}><h2>The AI brain</h2><span className="eyebrow">{running?'LEARNING':step===10?'TRAINING COMPLETE':'READY'}</span></div>
   <div className="neural-net">
    <div className="layer"><p style={{fontSize:'.8rem'}}>Input</p>{t.inputs.slice(0,3).map(n=><div key={n} className={`neuron ${step>2?'active':''}`}/>)}</div>
    <div className="layer"><p style={{fontSize:'.8rem'}}>Hidden</p>{[0,1,2].map(n=><div key={n} className={`neuron ${step>5?'active':''}`}/>)}</div>
    <div className="layer"><p style={{fontSize:'.8rem'}}>Output</p><div className={`neuron ${step>8?'active':''}`}/></div>
   </div>
   <div className="progress-track"><div className="progress-fill" style={{width:`${accuracy}%`}}/></div>
   <p style={{textAlign:'center',fontSize:'.9rem',marginTop:12}}>{running?'Training… adjusting model weights':step===10?'Done! The training simulation is complete.':'Start the simulation to watch the network update.'} · {accuracy}%</p>
  </div>
  <div className="page-actions" style={{marginBottom:32}}>
   {!trained?<button className="btn btn-primary" onClick={train}>Train the AI ↗</button>:running?<button className="btn btn-ghost" onClick={reset}>Stop training</button>:<><button className="btn btn-primary" onClick={reset}>Train again</button><Link to="/quiz" className="btn btn-ghost">Take the quiz</Link></>}
  </div>
  {trained&&step>=10&&<div className="card" style={{marginBottom:32}}><h2>Training results</h2><p style={{marginBottom:16}}>Simulation progress: <strong style={{color:'var(--green)'}}>100%</strong></p><div className="result-grid">{t.inputs.map(n=><div key={n}><strong>{n}</strong><span>{t.labels[n]?t.posLabel:t.negLabel}</span></div>)}</div><p style={{fontSize:'.8rem',marginTop:12}}>This is an educational simulation of training progress, not a measured machine-learning accuracy score.</p></div>}
  <div className="card" style={{marginBottom:32}}><h2>Teach the AI yourself</h2><p style={{fontSize:'.9rem',marginBottom:16}}>Label each number. Your score compares your labels with the task's correct pattern.</p>
   <div className="teach-grid">{t.inputs.map(n=><div className="teach-item" key={n}><strong>{n}</strong><div><button className={`label-button ${userLabels[n]===1?'label-selected':''}`} onClick={()=>labelExample(n,1)}>{t.posLabel}</button><button className={`label-button ${userLabels[n]===0?'label-selected':''}`} onClick={()=>labelExample(n,0)}>{t.negLabel}</button></div></div>)}</div>
   {Object.keys(userLabels).length>0&&<p aria-live="polite" style={{marginTop:16}}>Your labels: <strong style={{color:userAccuracy>=80?'var(--green)':'var(--yellow)'}}>{Object.keys(userLabels).length}/{t.inputs.length}</strong> · Match rate: <strong>{userAccuracy}%</strong>{allLabeled&&(userAccuracy===100?' — Every label matches.':' — Review the examples to improve your match rate.')}</p>}
  </div>
  <div className="card" style={{marginBottom:24}}><h3>Your progress</h3><p style={{fontSize:'.9rem',marginBottom:12}}>Tasks completed: {completedTasks.length} / 3</p><div className="task-progress">{(Object.keys(TASKS) as TaskKey[]).map(key=><span key={key} className={completedTasks.includes(key)?'task-done':''}/>)}</div></div>
  <div className="card"><h3>What just happened?</h3><p style={{fontSize:'.9rem'}}>This page demonstrates the idea of training through examples and feedback. Real AI models use mathematical optimization over data; this visual activity is a simplified learning analogy.</p></div>
 </div></div>;
}