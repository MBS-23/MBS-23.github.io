import {landing} from './pages'
import {certifications,CREDENTIAL_GROUPS,documents,internshipFolders} from './data/credentials'
import {ArrowUpRight} from 'lucide-react'
import './documents.css'
import {motion,useReducedMotion,useScroll,useTransform} from 'framer-motion'
import {useRef} from 'react'
import {experience} from './data/experience'
import {education} from './data/profile'
import {years} from './data/journey'

export function Background({page}:{page:string}){
 const reduce=useReducedMotion()
 return <section id="education" aria-label="Education and early experience">
  {page==='about'&&<>
  <small>Academic record · Andhra Pradesh</small><h2>Education</h2>
  {education.map(({period,degree,org,result},i)=>
   <motion.div key={org} className="academic" initial={reduce?false:{opacity:0,x:-24}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:.09*i,duration:.5}}>
   <small>{period}</small><div><h3>{degree}</h3><p>{org}</p></div><strong>{result}</strong>
   </motion.div>)}
  <p className="classNotes">I completed all four years without backlogs. My notes on the design and analysis of algorithms became a study guide for my class.</p>
  </>}
  {page==='timeline'&&<article id="timeline">
   <small>Education &amp; experience</small>
   <ol>{years.map(([year,stage,copy],i)=>
    <motion.li key={year} initial={reduce?false:{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.055}}>
     <time>{year}</time><div><h3>{year==='2026'?'February – August · Cybersecurity Analyst Intern':stage}</h3><p>{year==='2026'?'I completed my internship at Skills Uprise Spectranox, where I built security dashboards and alerts for two training apps. I also completed my B.Tech in AI and machine learning in 2026.':copy}</p></div>
    </motion.li>)}</ol>
   <div className="nowOpen"><small>2026 – present</small><h3>Open to opportunities</h3>
   <p>I’m working on independent projects and mentoring student teams at Project Veltrax. I’m available for full-time work in software development, security operations or technical support, and for freelance projects.</p>
   <a href={landing('contact')}>Get in touch ↗</a></div>
  </article>}
  {page==='experience'&&<article id="supraja">
   <div><small>From AI to cybersecurity</small><h2>Supraja Technologies</h2>
   <a href="#internships" onClick={()=>{document.querySelector<HTMLDetailsElement>('#internships')!.open=true}}>All internships and training ↓</a></div>
   <div>
    <small>21–23 October 2024 · Workshop</small>
    <p>I received a Certificate of Excellence at Supraja’s cybersecurity workshop and was selected for an internship. That was when I decided to pursue security alongside AI.</p>
    <small>22 May – 22 July 2025 · On site</small>
    <p>As a cybersecurity intern, I studied network protocols, reviewed Windows event logs and built a Python desktop interface for exporting network reports.</p>
    <small>Application security</small><p>My projects at Supraja included ShadowPortX and a system for monitoring unusual network activity. I continued with advanced application security training and received recommendation letters for employment and higher studies.</p>
   </div>
  </article>}
 </section>
}

const cycle=[
 ['Learn','I studied AI and machine learning at SASI Institute of Technology and Engineering. I keep learning through security research, technical reading and hands-on labs.'],
 ['Practise','I build small projects to test what I learn. For FiberOps, I wrote 25 integration tests against PostgreSQL, then measured what changed when I added an index.'],
 ['Share','As an analyst intern and technical trainer at Skills Uprise, I created 12+ labs for 50+ learners. I taught students how web forms connect to databases and how to handle user input safely.']
]
const skillGroups=[
 ['Software engineering','Java, Python, SQL, JavaScript, TypeScript, C, PHP, HTML, CSS','Spring Boot, FastAPI, Django, Flask, React, REST APIs, SQLAlchemy'],
 ['Security research and operations','Splunk, Microsoft Sentinel, Wazuh, Wireshark, log analysis, alert triage and incident documentation','OWASP Top 10, web application testing, Burp Suite, networking fundamentals'],
 ['AI and machine learning','PyTorch, scikit-learn, Hugging Face, OpenCV, YOLOv8, generative AI and vector search','I co-authored a paper on OmniAI Cloud for the International Conference on Cyber and AI Security (ICCAIS-029).'],
 ['Technical support and data analysis','Excel, SQL, Python, PostgreSQL, MySQL, SQLite, MongoDB, Postman and API troubleshooting','Data checks, issue reproduction, root cause analysis, reports and user support in English and Telugu.'],
 ['Development tools and testing','Git, GitHub Actions, Docker, Linux, pytest, Testcontainers, Ruff, Bash and CI/CD','Microsoft 365, GitHub Copilot, Claude, ChatGPT, Gemini and Canva.']
]
export function Practice(){
 const ref=useRef<HTMLElement>(null)
 const {scrollYProgress:p}=useScroll({target:ref,offset:['start .85','end .62']})
 const progress=useTransform(p,[0,1],[0,1])
 const reduce=useReducedMotion()
 return <section id="practice" className="practice" ref={ref}>
 <small>How I keep improving</small><h2>Learn. Practise. Share.</h2>
 <div className="trackline"><motion.i style={{scaleX:reduce?1:progress}}/></div>
 <div className="steps">{cycle.map(([title,desc],i)=><motion.div key={title} initial={reduce?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.45,delay:i*.1}}><small>0{i+1}</small><h3>{title}</h3><p>{desc}</p></motion.div>)}</div>
 </section>
}
function ProofLink({doc,name}:{doc?:keyof typeof documents;name:string}){
 if(!doc)return null
 const label=doc==='foundations'||doc==='vector'?'Certificate':'Documents'
 return <a className="proofLink" href={documents[doc]} target="_blank" rel="noopener noreferrer"
   aria-label={label+' for '+name+' (opens in a new tab)'}>{label} <ArrowUpRight size={16} aria-hidden="true"/></a>
}
export function Details({page}:{page:string}){
 return <div className="dossier">
 {page==='experience'&&<details open id="internships"><summary>Internships &amp; training</summary>
 {experience.map(({org,title,period,id})=><div className="entry" key={id}>
 <b>{org}</b><span>{title}</span><small>{period}</small>
 <ProofLink doc={internshipFolders[id]} name={org+' – '+title}/>
 </div>)}</details>}
 {page==='credentials'&&CREDENTIAL_GROUPS.map(({kind,label})=><details open key={kind}><summary>{label}</summary>
 {certifications.filter(item=>item.kind===kind).map(({title,issuer,meta,document:doc})=>
 <div className="entry" key={title}><b>{issuer}</b><span>{title}</span><small>{meta}</small>
 <ProofLink doc={doc} name={issuer+' – '+title}/>
 </div>)}
 </details>)}
 {page==='skills'&&skillGroups.map(([name,skills,other])=><details key={name} open><summary>{name}</summary><p>{skills}</p><p>{other}</p></details>)}
 </div>
}
