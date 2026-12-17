import {readFileSync,existsSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'

// Only audit the modules the production app imports. Archived experiments
// under src/components still belong to the older, token-based design.
const found=new Set()
function visit(file){
 if(found.has(file))return
 found.add(file)
 const source=readFileSync(file,'utf8')
 for(const [,target] of source.matchAll(/(?:from\s*|import\s*)['"](\.[^'"]+)['"]/g)){
  const base=resolve(dirname(file),target)
  const f=['.tsx','.ts','/index.tsx','/index.ts'].map(ext=>base+ext).find(existsSync)
  if(f)visit(f)
 }
}
visit(fileURLToPath(new URL('../src/main.tsx',import.meta.url)))
export const files=[...found]
