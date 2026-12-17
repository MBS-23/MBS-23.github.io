import {copyFileSync,cpSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
const home=readFileSync('dist/index.html','utf8')
for(const [title,slug] of JSON.parse(readFileSync('src/chapters.json','utf8'))){
 mkdirSync('dist/'+slug,{recursive:true})
 writeFileSync('dist/'+slug+'/index.html',home.replace(/<title>.*?<\/title>/,'<title>'+title.replace('&','&amp;')+' | Bala Sunil Podugu</title>'))
}
mkdirSync('dist/showcase',{recursive:true})
copyFileSync('public/_headers','dist/_headers')
cpSync('public/film','dist/film',{recursive:true})
for(const name of ['anton.woff2','Sunil-Podugu.pdf','showcase/portfolio.png','showcase/profile.svg','showcase/omni.png','showcase/secure.png','showcase/light.png','showcase/analysis.png']){
  copyFileSync('public/'+name,'dist/'+name)
}
