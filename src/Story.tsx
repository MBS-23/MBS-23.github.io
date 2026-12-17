import {useRef,useEffect} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {motion,useReducedMotion} from 'framer-motion'

import {chapters,pageLink} from './pages'
export function Brief(){
 const reduce=useReducedMotion()
 const video=useRef<HTMLVideoElement>(null)
 useEffect(()=>{
  const v=video.current!
  v.defaultPlaybackRate=v.playbackRate=.82
  const observer=new IntersectionObserver(([e])=>{
   if(e.isIntersecting&&!reduce)v.play().catch(()=>{})
   else v.pause()
  },{threshold:.05})
  observer.observe(v)
  const initialTarget=document.getElementById(location.hash.slice(1))
  const firstFrame=requestAnimationFrame(()=>initialTarget?.scrollIntoView({behavior:'instant'}))
  return ()=>{cancelAnimationFrame(firstFrame);observer.disconnect()}
 },[reduce])
 return <section id="brief" aria-labelledby="brief-title">
 <div className="duskFilm"><video ref={video} src="/film/dusk.mp4" poster="/film/portrait.webp"
 loop muted playsInline preload="metadata" disablePictureInPicture aria-hidden="true"/></div>
 <div className="topics">
 <small>Bala Sunil Podugu</small><h2 id="brief-title">In brief<span>.</span></h2>
 <nav aria-label="Portfolio sections">
 {chapters.map(([title,id],i)=>
  <motion.a key={id} href={pageLink(id)} initial={reduce?false:{y:12,opacity:0}}
   whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.045}}
>
   <span>0{i+1}</span>{title}<ArrowUpRight aria-hidden="true"/>
  </motion.a>)}
 </nav>
 <a href="#contact" className="briefContact">Get in touch <ArrowUpRight size={16}/></a>
 </div></section>
}
