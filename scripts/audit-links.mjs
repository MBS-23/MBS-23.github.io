import {readFileSync} from 'node:fs'
import {files} from './app-files.mjs'

const source=files.map(f=>readFileSync(f,'utf8')).join('\n')
const grab=(re,text=source)=>[...text.matchAll(re)].map(m=>m[1])
const chapters=JSON.parse(readFileSync(new URL('../src/chapters.json',import.meta.url),'utf8'))
const routes=new Set(chapters.map(([,slug])=>slug))
const ids=new Set(grab(/\bid="([a-z-]+)"/g))
const problems=[]
const note=m=>problems.push(m)
if(routes.size!==chapters.length||routes.size!==7)note('Expected seven unique chapter pages')
for(const route of routes){
 if(!/^[a-z-]+$/.test(route)||!source.includes("id==='"+route+"'"))note('Missing chapter '+route)
}
const cues=source.split('const stories:Cue[][]=')[1].split('function StoryLine')[0]
const targets=grab(/'([a-z-]+)'\]/g,cues)
if(!targets.length)note('No film destinations')
for(const route of targets)if(!routes.has(route))note('Unknown chapter '+route)
for(const id of [...grab(/href="#([a-z-]+)"/g),...grab(/landing\('([a-z-]+)'\)/g)]){
 if(!ids.has(id))note('Missing anchor '+id)
}
/* ---- external links ---- */
const externals = new Set([...source.matchAll(/https?:\/\/[^\s'"`)]+/g)].map((m) => m[0]))
for (const url of externals) {
  if (url.startsWith('http://')) note(`insecure external link: ${url}`)
}
const targetBlank = [...source.matchAll(/target="_blank"([\s\S]{0,160})/g)]
for (const [, after] of targetBlank) {
  if (!/rel="noreferrer noopener"|rel="noopener noreferrer"/.test(after)) {
    note('a target="_blank" link is missing rel="noreferrer noopener"')
  }
}

console.log('Checked',routes.size,'chapter pages and',targets.length,'film links')
if (problems.length) {
  console.log(`\n${problems.length} PROBLEM(S):`)
  for (const p of problems) console.log(`  ✗ ${p}`)
  process.exit(1)
}
console.log('\n✓ every link, anchor and scene resolves')
