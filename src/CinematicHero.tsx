import {pageLink} from './pages'
import {useState,useEffect,useRef} from 'react'
import {flushSync} from 'react-dom'
import {useReducedMotion} from 'framer-motion'
import {ArrowUpRight, ArrowDown, LockKeyhole} from 'lucide-react'
import {siOpenjdk,siPython,siMysql,siReact,siFastapi,siDocker,siTypescript,siSplunk,siPostgresql,siSpringboot,siGit,siLinux} from 'simple-icons'
import {ProjectImage} from './ProjectImage'
import './cinema.css'

const film=[
 {name:'Opening',src:'/film/title.mp4'},
 {name:'Story',src:'/film/prologue.mp4'},
 {name:'Work',src:'/film/focus.mp4'},
 {name:'Software',src:'/film/build.mp4'},
 {name:'Security',src:'/film/observe.mp4'},
 {name:'Practice',src:'/film/learn.mp4'},
 {name:'Toolkit',src:'/film/rear.mp4'},
 {name:'Journey',src:'/film/crimson.mp4'},
 {name:'Projects',src:''}
]
import {years} from './data/journey'
// Story cues stay in source time, so captions remain tied to the actions.
const rates=[.82,.82,.8,.76,.8,.76,.5,.5]
const projectSeconds=4.5
type Cue=[number,string,string,string,string,string]
const stories:Cue[][]=[
 [[0,'Tanuku, India','Bala Sunil Podugu','I studied artificial intelligence and machine learning at SASI Institute of Technology and Engineering.','Education','about'],
 [8,'B.Tech · 2026','Learning together','I wrote notes on the design and analysis of algorithms. My classmates started using them as a study guide.','Academic record','about'],
 [14,'AIMER Society × APSCHE','First experiments','I built a weather bot and worked on image recognition during my first AI internship.','Experience','experience'],
 [21,'Software · AI · Security','My direction','I want to build software, understand how it behaves and help keep it safe.','About me','about']],
 [[0,'Computer vision','Spotting patterns','My first image recognition project taught me to look closely at what changes from one frame to the next.','Projects','projects'],
 [5,'OmniAI Cloud','Choosing a route','For OmniAI Cloud, I wrote the routing logic that picks one of nine models for each request.','See the interface','projects'],
 [11,'Project Veltrax · CEO','Leading a team','I mentor student teams as they turn an idea into a prototype they can explain.','Project Veltrax','veltrax']],
 [[0,'FiberOps / Java + PostgreSQL','Build and test','I wrote 25 integration tests for a service that manages network equipment and work orders.','View projects','projects'],
 [6,'Query performance','Measure the change','A composite index cut lookup time from 32.6 ms to 0.068 ms on 200,000 test rows.','See the benchmark','projects']],
 [[0,'Supraja Technologies','A second look','The habit I brought home from my Supraja internship was to check the details. One event can change how I read a log.','My experience','experience'],
 [6,'Security operations','Back at my desk','I built a log processing pipeline that groups events and prioritises alerts for review.','SOC Platform','projects']],
 [[0,'Skills Uprise · Feb – Aug 2026','From logs to alerts','I completed my Cybersecurity Analyst internship building dashboards and email alerts for two training applications.','Skills and training','experience'],
 [6,'Technical training','Notes into labs','I created more than a dozen practice labs. Explaining each exercise helped me write clearer reports.','My approach','about']]
]

function StoryLine({index,time}:{index:number;time:number}){
 const [at,kicker,title,description,link,href]=stories[index-1].reduce((a,b)=>time>=b[0]?b:a)
 return <div key={at} className="scriptCopy"><small>{kicker}</small><h2>{title}</h2>
 <p>{description}</p><a href={pageLink(href)}>{link}<ArrowUpRight size={16}/></a></div>
}
const tools=[
 [siOpenjdk,'Java','REST services in FiberOps','#ff905c'],
 [siPython,'Python','Log processing and AI models','#87bef7'],
 [siMysql,'MySQL','Relational data and SQL queries','#76c4eb'],
 [siReact,'React','Interactive interfaces in this portfolio'],
 [siFastapi,'FastAPI','Model routing in OmniAI Cloud','#3de4c5'],
 [siDocker,'Docker','Containerised development'],
 [siTypescript,'TypeScript','Typed components and film cues','#59a8ff'],
 [siSplunk,'Splunk','Event searches and dashboards','#a3eb49'],
 [siPostgresql,'PostgreSQL','Query optimisation in FiberOps','#8bbdff'],
 [siSpringboot,'Spring Boot','Backend services in FiberOps'],
 [siGit,'Git','Version control and collaboration'],
 [siLinux,'Linux','Command line and system logs']
] as const
export function ToolDeck(){
 const [index,pick]=useState(0)
 return <div className="toolDeck"><p aria-live="polite">{tools[index][1]} · {tools[index][2]}</p>
 <div>{tools.map(([icon,label,,tint],i)=><button key={label} aria-pressed={index===i} onClick={()=>pick(i)}>
 <svg viewBox="0 0 24 24" fill={tint??'#'+icon.hex} aria-hidden="true"><path d={icon.path}/></svg>{label}</button>)}</div></div>
}
function Orbit({time}:{time:number}){
 const [selected,pick]=useState<number|null>(null)
 const [motion,setMotion]=useState({since:0,angle:0,stop:null as number|null})
 const {stop}=motion
 const phase=motion.angle+(stop===null?(time-motion.since)*.34:0)
 const hold=(i:number|null)=>setMotion({since:time,angle:phase,stop:i})
 return <div className="stellar">
 <div className="ground"/><div className="lightTrail"/><div className="lightTrail second"/>
 <div className="sceneHead" aria-live="polite"><h2>{selected===null?'Toolkit':tools[selected][1]}</h2>
 <p>{selected===null?'Select a tool to explore':tools[selected][2]}</p></div>
 <div className="toolRing" onPointerLeave={()=>hold(null)} onBlur={()=>hold(null)}>
 {tools.map(([icon,label,,tint],i)=>{
  const a=i*Math.PI/6+phase
  const x=44*Math.sin(a),y=-42*Math.cos(a)
  const active=selected===i || stop===i
  return <button key={label} aria-label={label} aria-pressed={selected===i}
  onPointerEnter={e=>{if(e.pointerType==='mouse')hold(i)}} onPointerLeave={()=>hold(null)}
  onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))hold(i)}}
  style={{animationDelay:(i%6)*.065+'s',transform:'translate(-50%,-50%) translate3d('+x+'cqw,'+y+'cqh,'+(active?90:-64*Math.cos(a))+'px) rotateY('+(active?0:-26*Math.sin(a))+'deg) rotateX('+(active?0:16*Math.cos(a))+'deg)',zIndex:active?5:1}}
  onClick={()=>pick(selected===i?null:i)}>
   <svg viewBox="0 0 24 24" fill={tint??'#'+icon.hex} aria-hidden="true"><path d={icon.path}/></svg><span>{label}</span>
  </button>
 })}
 </div></div>
}
function Journey({time}:{time:number}){
 const [choice,select]=useState({index:0,at:0})
 const n=(choice.index+Math.min(years.length-1,Math.floor(Math.max(0,time-choice.at)/(8.5/years.length))))%years.length
 const hand=(1.5-n)*30
 return <div className="chronicle horizon">
 <div className="ground"/>
 <div className="clockArch">
 <svg viewBox="0 0 800 400" aria-hidden="true" fill="none">
 {[318,331,354].map(r=><circle key={r} cx="400" cy="46" r={r} stroke="#ffc282" opacity={r===331?.85:.27}/>)}
 {Array.from({length:61},(_,i)=><path key={i} transform={'rotate('+(i-30)*3+' 400 46)'} d={'M400 359v-'+(i%5?9:23)} stroke="#f9b570" strokeWidth={i%5?1:2.4}/>)}
 <g className="clockHand" style={{rotate:-hand+'deg'}}>
 <path d="M400 46L366 369H434Z" fill="#ff36001c"/><path d="M400 46V377" stroke="#ff6930" strokeWidth="5"/>
 <path d="M400 46V377" stroke="#fff1b2" strokeWidth="2"/><circle cx="400" cy="377" r="7" fill="#fff1b2"/>
 </g>
 </svg>
 <div className="pinLock"><LockKeyhole/></div>
 {years.map(([year],i)=>{
 const angle=(1.5-i)*Math.PI/6
 return <button key={year} onClick={()=>select({index:i,at:time})} aria-pressed={n===i}
 style={{left:50+46*Math.sin(angle)+'%',top:11.5+92*Math.cos(angle)+'%'}}>{year}</button>})}
 </div>
 <div key={n} className="historyCaption"><small>My journey · {years[n][0]}</small><h2>{years[n][1]}</h2><p>{years[n][2]}</p></div>
 </div>
}
function Gallery({projects,time}:{projects:string[][];time:number}){
 const [choice,select]=useState({at:0,index:0})
 const n=(choice.index+Math.min(projects.length-1,Math.floor(Math.max(0,time-choice.at)/projectSeconds)))%projects.length
 const [type,name,repo,,stack]=projects[n]
 return <div className="screens">
 <div className="halo"/><div className="ground"/>
 <div className="sceneHead"><small>Selected work</small><h2>Projects</h2></div>
 <div className="arc">{projects.map((p,i)=>{
 const half=Math.floor(projects.length/2)
 const offset=(i-n+projects.length+half)%projects.length-half
 return <button key={p[2]} aria-label={p[1]} aria-pressed={i===n} className="panel galleryPanel"
 style={{transform:'translate(-50%,-50%) translateX('+offset*102+'%) rotateY('+offset*-19+'deg) translateZ('+(-Math.abs(offset)*62)+'px)',visibility:Math.abs(offset)>2?'hidden':'visible'}} onClick={()=>select({index:i,at:time})}>
 <ProjectImage repo={p[2]}/></button>})}</div>
 <div className="screenInfo" key={repo}><small>{type} · {stack}</small><a href={'https://github.com/MBS-23/'+repo}>{name} <ArrowUpRight/></a></div>
 </div>
}
export function Hero({projects}:{projects:string[][]}){
 const reduce=useReducedMotion()
 const [index,select]=useState(0)
 const [replay,restart]=useState(0)
 const [time,tick]=useState(0)
 const [visible,show]=useState(true)
 const stage=useRef<HTMLElement>(null)
 const reel=useRef<HTMLVideoElement>(null)
 const wash=useRef<HTMLCanvasElement>(null)
 const meter=useRef<HTMLDivElement>(null)
 const completed=useRef(false)
 const galleryTime=useRef(0)
 const galleryDuration=projectSeconds*projects.length
 const current=film[index]
 const next=film[index+1]
 function seek(n:number){
  completed.current=false
  galleryTime.current=0
  tick(0)
  if(n===index&&reel.current)reel.current.currentTime=0
  if(n===index&&!reel.current)restart(x=>x+1)
  select(n)
 }
 useEffect(()=>{
  const el=stage.current!
  const startOver=()=>{if(location.hash==='#home'){completed.current=false;tick(0);select(0)}}
  window.addEventListener('hashchange',startOver)
  const observer=new IntersectionObserver(([entry])=>show(entry.intersectionRatio>.48),{threshold:[0,.48]})
  observer.observe(el)
  return ()=>{observer.disconnect();window.removeEventListener('hashchange',startOver)}
 },[])
 useEffect(()=>{
  const v=reel.current
  let frame=0,previous=0,lastPaint=-1,lastWash=-1,disposed=false
  const colour=wash.current?.getContext('2d')
  function advance(now:number){
   if(!v&&previous&&!document.hidden)galleryTime.current+=Math.min(100,now-previous)/1000
   previous=now
   const local=v?.currentTime??galleryTime.current
   const duration=v?.duration??galleryDuration
   if(meter.current&&Number.isFinite(duration)&&duration>0){
    meter.current.style.transform='scaleX('+Math.min(1,local/duration)+')'
   }
   if(colour&&v&&v.readyState>=2&&local-lastWash>=.1){
    colour.drawImage(v,0,0,48,28)
    lastWash=local
   }
   if(local-lastPaint>=(index===6?.016:.04)||local<lastPaint){
    tick(local)
    lastPaint=local
   }
   if((v?.ended || v?.error || (!v&&local>=galleryDuration))){
    if(next){
     const cross=()=>{
      if(disposed)return
      galleryTime.current=0
      flushSync(()=>{tick(0);select(index+1)})
     }
     if(document.startViewTransition)document.startViewTransition(cross)
     else cross()
    }
    else if(!completed.current){
     completed.current=true
     const close=()=>document.getElementById('brief')?.scrollIntoView({behavior:'instant'})
     if(document.startViewTransition)document.startViewTransition(close)
     else close()
    }
    return
   }
   frame=requestAnimationFrame(advance)
  }
  if(visible&&!reduce&&!completed.current){
   const sync=()=>{
    if(document.hidden){v?.pause();cancelAnimationFrame(frame);previous=0;return}
    if(v){
     v.muted=true
     v.defaultPlaybackRate=v.playbackRate=rates[index]??1
     v.play().catch(()=>{})
    }
    frame=requestAnimationFrame(advance)
   }
   sync()
   document.addEventListener('visibilitychange',sync)
   return ()=>{disposed=true;document.removeEventListener('visibilitychange',sync);cancelAnimationFrame(frame);v?.pause()}
  }
  v?.pause()
 },[visible,reduce,index,next,replay,galleryDuration])
 const section=index>=2&&index<=5?2:index
 return <section ref={stage} id="home" className={'cinema cut'+index} aria-label="Bala Sunil’s portfolio film">
 <header><a href="#home" className="brand" onClick={()=>seek(0)}>BVVS<span>.</span></a>
 <nav aria-label="Film chapters">{[0,1,2,6,7,8].map(i=><button key={i} aria-current={section===i?'step':undefined} onClick={()=>seek(i)}>{film[i].name}</button>)}</nav>
 <a className="book" href="#contact">Get in touch <ArrowUpRight size={16}/></a></header>
 <div className="filmStage">
 {index===0&&<div className="typeReveal"><div className="welcome">Welcome to my world</div><h1 aria-label="Bala Sunil">{['Bala','Sunil'].map((word,j)=><span key={word}>{Array.from(word,(letter,i)=><b key={i} style={{animationDelay:(1.1+(j?i:3-i)*.14)+'s'}}>{letter}</b>)}</span>)}</h1></div>}
 {index>=1&&index<=5&&<canvas ref={wash} width="48" height="28" className="sceneWash" aria-hidden="true"/>}
 {[current,next].map((clip,i)=>clip?.src&&<div key={clip.src} className={i?'buffer':'picture'}>
  <video ref={i?undefined:reel} src={clip.src} poster={clip===film[0]?'/film/opening.webp':undefined}
  muted playsInline preload="auto" disablePictureInPicture aria-hidden="true"
  onError={()=>{if(!i&&next)seek(index+1)}}/></div>)}
 {index===0&&<><div className="openingCopy"><small>Available for work · India</small><p>Software developer<br/>&amp; security researcher</p></div><a className="resumeLink" href="/Sunil-Podugu.pdf" download>Résumé <ArrowDown size={17}/></a></>}
 {index>=1&&index<=5&&<StoryLine key={index} index={index} time={time}/>}
 {index===1&&<div className="frames" aria-hidden="true"><img src="/film/steps.webp" alt=""/><img src="/film/street.webp" alt=""/></div>}
 {index===6&&<Orbit time={time}/>}
 {index===7&&<Journey time={time}/>}
 {index===8&&<Gallery key={replay} projects={projects} time={time}/>}
 </div>
 <div className="endline"><div className="cueMeter" key={index} ref={meter} aria-hidden="true"/>
 <small>0{index+1} <span>/</span> {current.name}</small><div className="filmMarks" aria-hidden="true">{film.map((s,i)=><i className={index===i?'on':i<index?'passed':''} key={s.name}/>)}</div>
 <a href="#brief">In brief <ArrowDown size={15}/></a></div>
 </section>
}
