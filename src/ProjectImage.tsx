import {useRef,useState} from 'react'
import {Maximize2, X, ArrowUpRight} from 'lucide-react'

const views=[
 ['/showcase/secure.png','SecureLens AI','Dashboard','How many issues are still open? The severity chart and resolution history show what needs attention in this demo.','securelens-ai'],
 ['/showcase/light.png','SecureLens AI','Light theme','The same dashboard in daylight colours. Compare the severity breakdown with the open and resolved trends.','securelens-ai'],
 ['/showcase/omni.png','OmniAI Cloud','Home','An image, a PDF or a line of text can all start here. I built the routing component that decides which models each request needs.','omniai-cloud'],
 ['/showcase/analysis.png','OmniAI Cloud','Image analysis','One example brings image classification, object detection and an automatically generated caption together in one report.','omniai-cloud']
]
const artwork:Record<string,string[]>={
 'omniai-cloud':views[2],
 'securelens-ai':views[0],
 'MBS-23.github.io':['/showcase/portfolio.png','Portfolio artwork'],
 'MBS-23':['/showcase/profile.svg','Personal profile artwork','readme']
}

const illustrations: Record<string,[string,string,string]> = {
 'Log-Based-SOC-Platform':['Signal review','Event stream','#ff9068'],
 'ShadowPortX':['ShadowPortX','Findings & reports','#68e5ff'],
 'Offensive-Defensive-Port-Scanner-Project':['Network reports','Desktop interface','#a8a3ff']
}
function Cover({repo}:{repo:string}){
 const [heading,detail,color]=illustrations[repo]
 const pulse=repo==='Log-Based-SOC-Platform'
 const deck=repo==='ShadowPortX'
 return <div className="projectShot graphic" style={{color}}>
 <svg viewBox="0 0 520 320" role="img" aria-label={heading+' illustration'}>
 <g fill="none" stroke="currentColor">
 {pulse?Array.from({length:28},(_,i)=><path key={i} opacity={.22+i*.025} d={'M-10 '+(82+i*4)+' C120 '+(12+i*6)+' 225 '+(340-i*11)+' 308 '+(99+i*2)+' S405 '+(24+i*8)+' 575 '+(64+i*4)}/>)
 :deck?Array.from({length:11},(_,i)=><rect key={i} opacity={1-i*.06} x={228+i*7} y={32+i*7} width="182" height="140" rx="17" transform="skewY(-9) translate(0 50)"/>)
 :[0,1,2,3,4,5].map(i=><g key={i} transform={'translate(331 140) rotate('+60*i+')'}><path d="M0 0L0 -105L91 -52" opacity=".45"/><circle cy="-105" r="10" fill="#121424"/><circle cy="-105" r="4" fill="currentColor"/><circle cy="-55" r="34" opacity=".45"/></g>)}
 </g>
 <text x="28" y="244" fontFamily="Kanit,sans-serif" fontSize="36" fill="#fff">{heading}</text>
 <text x="29" y="282" fontFamily="monospace" letterSpacing="2" fontSize="17" fill="currentColor">{detail.toUpperCase()}</text>
 </svg></div>
}
export function ProjectImage({repo}:{repo:string}){
 if(illustrations[repo])return <Cover repo={repo}/>
 const art=artwork[repo]
 if(art)return <div className={'projectShot '+(art[2]&&art.length===3?art[2]:'')}><img src={art[0]} alt={art[1]}/></div>
 const sql=repo==='fiberops-inventory-api'
 const bars=sql?[['Before index','32.6 ms',100],['After index','0.068 ms',.209]]:[['Baseline','16.2%',16.2],['ClauseLens','77.1%',77.1]]
 return <div className={'projectShot plot '+(sql?'latency':'accuracy')}>
  <b>{sql?'Queue lookup · 200k rows':'Test accuracy · 41 classes'}</b>
  {bars.map(([label,value,size])=><div key={label}><span>{label}<strong>{value}</strong></span><i style={{width:size+'%'}}/></div>)}
 </div>
}
export function ProjectFocus(){
 const [index,pick]=useState(0)
 const [zoomed,zoom]=useState(false)
 const modal=useRef<HTMLDialogElement>(null)
 const [src,name,title,description,repo]=views[index]
 const selection=<div className="viewTabs">{views.map((v,i)=><button key={v[0]} aria-pressed={index===i} onClick={()=>{zoom(false);pick(i)}}>{v[2]}</button>)}</div>
 return <div className="projectFocus">
  <button className="featureShot" aria-label={'Expand '+name+' '+title} onClick={()=>modal.current?.showModal()}>
   <img src={src} key={src} alt={name+' '+title}/><Maximize2 size={38}/>
  </button>
  <div className="featureText"><small>Project preview / 0{index+1} of 04</small>
   <h3>{name}</h3><p>{description}</p>{selection}
   <a href={'https://github.com/MBS-23/'+repo}>View on GitHub <ArrowUpRight size={17}/></a>
  </div>
  <dialog ref={modal} aria-label="Project screenshots" onClose={()=>zoom(false)} onClick={e=>{if(e.target===e.currentTarget)modal.current?.close()}}>
   <div><b>{name} · {title}</b><button className="zoomBtn" onClick={()=>zoom(!zoomed)}>{zoomed?'Fit image':'Zoom in'}</button><button aria-label="Close preview" onClick={()=>modal.current?.close()}><X/></button></div>
   <div key={src} className={zoomed?'imagePan zoomed':'imagePan'} tabIndex={0} role="region" aria-label="Screenshot detail">
    <img src={src} alt={name+' '+title}/>
   </div>{selection}
  </dialog>
 </div>
}
