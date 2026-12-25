import { Link, useLocation } from 'react-router-dom';

type ResultState={score?:number;total?:number;category?:string};

export function Result(){
 const location=useLocation();
 const result=(location.state||{}) as ResultState;
 const hasScore=typeof result.score==='number'&&typeof result.total==='number'&&result.total>0;
 const percentage=hasScore?Math.round((result.score!/result.total!)*100):null;
 return <div className="page"><div className="container" style={{maxWidth:680,textAlign:'center'}}>
  <span className="eyebrow">YOUR BRAINPATH SUMMARY</span>
  <h1 style={{margin:'14px 0 18px'}}>{hasScore?'Your learning snapshot':'Thanks for exploring BrainPath'}</h1>
  {hasScore?<div className="card" style={{margin:'28px 0',textAlign:'center'}}><p style={{fontSize:'3.5rem',fontWeight:700,color:'var(--blue)',lineHeight:1.2}}>{result.score}/{result.total}</p><p>{percentage}% correct · {result.category||'All topics'}</p><p style={{marginTop:12}}>{percentage===100?'Excellent work. You have a strong grasp of these ideas.':percentage!>=70?'Good progress. Review the explanations and keep practicing.':'Every attempt gives you useful feedback. Revisit the learning pages and try again.'}</p></div>:<p style={{margin:'0 auto 30px',maxWidth:550}}>You explored how the brain learns, how AI can recognize patterns, and how practice helps build understanding.</p>}
  <div className="page-actions"><Link to="/learn" className="btn btn-primary">Explore the brain ↗</Link><Link to="/train" className="btn btn-ghost">Train an AI</Link><Link to="/quiz" className="btn btn-ghost">Retake quiz</Link></div>
 </div></div>;
}