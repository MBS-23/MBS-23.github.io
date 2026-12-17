import chapters from './chapters.json'
export {chapters}
const standalone=location.protocol==='file:'
export const chapter=standalone?new URLSearchParams(location.search).get('page')||'':location.pathname.split('/')[1]
export const pageLink=(id:string)=>standalone?'?page='+id:'/'+id+'/'
export const landing=(id:string)=>(standalone?'?page=':'/')+'#'+id
