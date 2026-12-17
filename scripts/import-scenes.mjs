import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import path from 'node:path'
import {createHash} from 'node:crypto'

// Only the prefixed sources below may become public. No private folder is copied.
const dir='assets', dest='public/film'
const sources=fs.existsSync(dir)?fs.readdirSync(dir):[]
const bin='.resume-tools/imageio_ffmpeg/binaries'
const ff=process.env.FFMPEG || (fs.existsSync(bin)?path.resolve(bin,fs.readdirSync(bin).find(s=>s.endsWith('.exe'))||'ffmpeg'):'ffmpeg')
fs.mkdirSync(dest,{recursive:true})
const cache='node_modules/.cache/film'
fs.mkdirSync(cache,{recursive:true})
const run=args=>{
 const r=spawnSync(ff,['-v','error','-nostdin','-y',...args],{stdio:'inherit'})
 if(r.error||r.status)throw r.error||Error('Film export failed')
}
const asset=prefix=>{
 const match=sources.filter(f=>f.toLowerCase().startsWith(prefix.toLowerCase())&&/\.(mp4|png|jpeg)$/i.test(f))
 if(match.length!==1)throw Error('Expected exactly one source for '+prefix)
 return path.join(dir,match[0])
}
function write(name,inputs,options){
 const out=dest+'/'+name
 if(!sources.length&&fs.existsSync(out))return
 const files=inputs.map(asset)
 const signature=createHash('sha256').update(JSON.stringify([options,files.map(f=>[f,fs.statSync(f).size,fs.statSync(f).mtimeMs])])).digest('hex')
 const flag=cache+'/'+name+'.txt'
 if(fs.existsSync(out)&&fs.existsSync(flag)&&fs.readFileSync(flag,'utf8')===signature)return
 console.log('Preparing',out)
 run([...files.flatMap(f=>['-i',f]),...options,'-an','-map_metadata','-1',out])
 fs.writeFileSync(flag,signature)
}
const make=(name,takes,size='480:854',grade='eq=contrast=1.035:saturation=0.94')=>{
 // Dissolve around the original cue, preserving the duration of every take.
 const filters=takes.map(([,start,length],i)=>{
  const handles=takes.length>1?',tpad=start_mode=clone:stop_mode=clone:start='+(i?6:0)+':stop='+(i+1<takes.length?6:0):''
  return '['+i+':v]trim=start='+start+':duration='+length+',setpts=PTS-STARTPTS,fps=24,scale='+size+':flags=lanczos,setsar=1,format=yuv420p'+handles+'[v'+i+']'
 })
 let previous='[v0]',cue=takes[0][2]
 for(let i=1;i<takes.length;i++){
  filters.push(previous+'[v'+i+']xfade=transition=fade:duration=0.5:offset='+(cue-.25)+'[mix'+i+']')
  previous='[mix'+i+']'
  cue+=takes[i][2]
 }
 // The browser blends chapters. Keep the first and last frames fully exposed.
 const slowMotion=['rear','crimson'].includes(name)?',tpad=stop_mode=clone:stop=2,minterpolate=fps=48:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,trim=duration='+cue:''
 filters.push(previous+grade+',format=yuv420p'+slowMotion+'[cut]')
 write(name+'.mp4',takes.map(t=>t[0]),['-filter_complex',filters.join(';'),'-map','[cut]','-c:v','libx264','-preset','veryfast','-crf','17','-threads','4','-movflags','+faststart'])
}
if(sources.length){
 // Preserve the coat gesture and the last movement of each shot.
 make('title',[['Overcoat Walk — 7s',0,7]],'480:854','eq=contrast=1.07:saturation=0.95')
 make('prologue',[['departmp4-scene1',1,13.75],['departmp4-scene2',.35,4.5],['departmp4-scene2',7.8,3],['departmp4-scene3',0,5]],'1600:900')
 make('focus',[['cabmp4',4.25,5],['Sunrise Station',0,6],['arrivalmp4',5,5]])
 make('build',[['officemp4',3.75,6],['reviewmp4',0,5]])
 make('observe',[['returnmp4',6.5,6],['homemp4',6,5]])
 make('learn',[['securitymp4',0,6],['practicemp4',.15,3],['practicemp4',6.5,2]])
 make('rear',[['toolsmp41',0,7]],'532:792')
 make('crimson',[['toolsmp42',.25,8.5]])
 make('dusk',[['Overcoat Walk — Dusk',0,15]])
 for(const [name,prefix,w] of [['portrait','Your look',1024],['steps','Scene 2',860],['street','Scene 3',860]]){
  write(name+'.webp',[prefix],['-vf','scale='+w+':-2','-frames:v','1','-quality','91'])
 }
 write('opening.webp',['Overcoat Walk — 7s'],['-ss','0.56','-frames:v','1','-quality','92'])
}
for(const n of ['title','prologue','focus','build','observe','learn','rear','crimson','dusk'])if(!fs.existsSync(dest+'/'+n+'.mp4'))throw Error('Missing scene '+n)
