import {ArrowUpRight, RotateCw, Download} from 'lucide-react'
import {motion, useReducedMotion, useScroll} from 'framer-motion'
import {useState,useEffect} from 'react'
import {Practice,Details,Background} from './Practice'
import {ProjectImage,ProjectFocus} from './ProjectImage'
import './showcase.css'
import {Brief} from './Story'
import {Hero,ToolDeck} from './CinematicHero'
import {chapter,chapters,landing,pageLink} from './pages'


const github='https://github.com/MBS-23'
const linkedin='https://www.linkedin.com/in/bala-veera-venkata-sunil-podugu-294758292/'
const veltrax='https://project-veltrax.netlify.app/'
const projects=[
 ['Backend','FiberOps','fiberops-inventory-api','I built a REST service for network inventory and work orders. On 200,000 test rows, a composite index cut queue lookup time from 32.6 ms to 0.068 ms.','Java · Spring Boot · PostgreSQL','25','integration tests'],
 ['Security','SOC Platform','Log-Based-SOC-Platform','I built a pipeline to collect and normalise application logs, score events and turn them into prioritised alerts for review.','Python · Event processing · Reporting','SOC','log analysis'],
 ['AI','OmniAI Cloud','omniai-cloud','In a four-person team, I built the component that selects a model for each image, PDF or text request.','Python · FastAPI · PyTorch','09','AI models'],
 ['AI','ClauseLens','AI-Powered-Legal-Contract-Analyzer-clauselens','I built a document analyser that identifies 41 types of contract clauses. Its classification accuracy reached 77.1% against a 16.2% baseline.','Python · NLP · Document processing','77.1%','accuracy'],
 ['Security','SecureLens AI','securelens-ai','The dashboard groups open findings by severity and tracks how many issues have been resolved. The demo shows the same view in light and dark themes.','Python · API · CLI','CLI','developer tools'],
 ['Security','ShadowPortX','ShadowPortX','A full-stack project that brings security findings and exposure reports into a single workspace.','FastAPI · React · Python','API','reporting'],
 ['Security','Network scanner','Offensive-Defensive-Port-Scanner-Project','For my Supraja internship, I built a desktop interface that exports network reports as PDFs.','Python · PyQt6','PDF','report export'],
 ['Web','Portfolio','MBS-23.github.io','My personal site brings together projects, internship work and a motion-led introduction.','TypeScript · React · Framer Motion','UI','personal site'],
 ['Web','GitHub profile','MBS-23','My profile README and the animated SVG I use to introduce my experience and organise my repositories.','SVG · Markdown','SVG','profile artwork']
]
function Badge(){
 const [back,flip]=useState(false)
 const [role,setRole]=useState(0)
 const roles=['AI & ML graduate','Software developer','Security researcher','Technical analyst','Continuous learner']
 useEffect(()=>{
  if(back||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const cycle=window.setInterval(()=>setRole(v=>(v+1)%roles.length),3100)
  return ()=>clearInterval(cycle)
 },[back])
 const reduce=useReducedMotion()
 return <motion.div className="pass" initial={reduce?false:{y:-110,rotate:16,opacity:0}} whileInView={{y:0,rotate:-5,opacity:1}} transition={reduce?{duration:0}:{type:'spring',bounce:.44,duration:1.35}} viewport={{once:true,amount:.3}}>
 <button className="badge" aria-label="Flip portfolio ID card" aria-pressed={back} onClick={()=>flip(!back)}>
 <div className={back?'card turned':'card'}>
 <div className="face" aria-hidden={back}><small>BVVS / Flip ID <RotateCw size={15}/></small>
 <div className="photo"><img src="/film/portrait.webp" alt="AI portrait of Bala Sunil in sunglasses"/></div><b>Bala Sunil Podugu</b>
 <motion.small key={role} initial={reduce?false:{opacity:0,y:6}} animate={{opacity:1,y:0}}>{roles[role]}</motion.small><div className="barcode"/></div>
 <div className="face reverse" aria-hidden={!back}><small>Experience <RotateCw size={15}/></small>
 <b>Skills Uprise</b>Cyber Security Analyst Intern<br/>Feb – Aug 2026
 <b>Huebits Tech</b>GenAI Intern<br/>Jan – Mar 2026
 <b>Cothon Solutions</b>AI/ML Intern<br/>May – Jul 2025</div>
 </div></button></motion.div>
}
function Work(){
 const [filter,set]=useState('All')
 const reduce=useReducedMotion()
 return <section id="work"><small>Public repositories · Expand a preview to inspect the dashboard</small>
 <ProjectFocus/>
 <div className="filters">{['All','Backend','AI','Security','Web'].map(n=><button key={n} onClick={()=>set(n)} aria-pressed={filter===n}>{n}</button>)}</div>
 <div className="gridwork">{projects.map(([type,name,repo,desc,stack,num,label],i)=>filter!=='All'&&type!==filter?null:
 <motion.a href={github+'/'+repo} className="project" key={repo} initial={reduce?false:{opacity:.4,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4}}>
 <ProjectImage repo={repo}/><small className="projectType">0{i+1} / {type} · {num} {label}</small>
 <h3>{name}<ArrowUpRight/></h3><p>{desc}</p><small>{stack}</small></motion.a>)}</div>
 </section>
}
function ChapterPage({index}:{index:number}){
 const [name,id]=chapters[index]
 const next=chapters[index+1]
 return <main className="chapterPage">
 <header className="pageBar"><a className="brand" href={landing('home')}>BVVS<span>.</span></a>
 <a href={landing('brief')}>← In brief</a><a href={landing('contact')}>Get in touch ↗</a></header>
 <h1 className="pageName"><small>0{index+1} / 07</small>{name}</h1>
 {id==='about'&&<>
 <section id="about"><Badge/><div className="bio"><small>2026 graduate · Tanuku, India</small><h2>Hi, I’m Sunil.</h2>
 <p>I’m Podugu Bala Veera Venkata Sunil, an AI and machine learning graduate, software developer and security researcher. I’m looking for my first full-time role in software engineering, security operations or technical support.</p>
 <p>I learn by building something, measuring how it works and asking for feedback. During my internships, I worked with developers to resolve issues and built tools that made application logs easier to understand.</p>
 <a href="/Sunil-Podugu.pdf" download className="pill">Download résumé <Download size={16}/></a></div></section>
 <Background page="about"/><Practice/></>}
 {id==='experience'&&<><section id="skills"><small>February – August 2026 · Completed</small><h2>Cybersecurity Analyst Intern</h2>
 <p>At Skills Uprise Spectranox, I built two training dashboards with email alerts, worked with developers to resolve reported issues and taught more than 50 students.</p>
 <Details page={id}/></section><Background page="experience"/></>}
 {id==='projects'&&<Work/>}
 {id==='timeline'&&<Background page="timeline"/>}
 {id==='skills'&&<><ToolDeck/><section id="skills"><small>Languages, frameworks and platforms</small><h2>Skills by field</h2><Details page={id}/></section></>}
 {id==='credentials'&&<section id="skills">
 <a href="/Sunil-Podugu.pdf" download className="pill credentialResume">Download résumé <Download size={16}/></a>
 <Details page={id}/></section>}
 {id==='veltrax'&&
 <section id="lead"><small>CEO · Student mentorship</small><h2>From idea to prototype</h2>
 <p>I lead a team that mentors final-year students through software, AI and hardware projects. We help students turn their own ideas into working prototypes, test them and prepare for their viva.</p>
 <a href={veltrax} className="pill">Visit Project Veltrax <ArrowUpRight/></a></section>
}
 <nav className="nextPage"><a href={landing('brief')}>← In brief</a>
 <a href={next?pageLink(next[1]):landing('contact')}>{next?next[0]:'Let’s work'} ↗</a></nav>
 </main>
}
export default function App(){
 const {scrollYProgress:page}=useScroll()
 const index=chapters.findIndex(([,id])=>id===chapter)
 if(index>=0)return <ChapterPage index={index}/>
 return <main><motion.div className="progress" style={{scaleX:page}}/><Hero projects={projects}/>
 <Brief/>
 <footer id="contact"><small>Open for freelance projects and full-time roles</small><h2>Let’s work.</h2>
 <p>Hiring a fresher? I’d love to work on production systems, learn from experienced teammates and take responsibility for real user issues. I’m also available for freelance API, dashboard and AI projects.</p>
 <a href="mailto:bvvsedu@gmail.com">bvvsedu@gmail.com ↗</a>
 <nav><a href="/Sunil-Podugu.pdf" download>Résumé ↓</a><a href={github}>GitHub</a><a href={linkedin}>LinkedIn</a><a href="#brief">In brief</a><a href="#home">Back to top ↑</a></nav>
 </footer></main>
}
