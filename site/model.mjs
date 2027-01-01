export const samples={
  cabinet:'{"plate":{"ink":"violet","count":3},"labels":["arc","line"],"sealed":true}',
  paths:'{"a/b":{"~edge":null},"":{"0":"zero"},"tiles":[{"id":1},false]}',
  scalars:'[null, true, 4.5, "text", {}, [], "α"]',
  malformed:'{"plate": [1, }'
};
const kind=v=>v===null?"null":Array.isArray(v)?"array":typeof v;
const escapeToken=k=>k.replaceAll("~","~0").replaceAll("/","~1");
export function inspect(text){
  const fail=error=>({ok:false,error,nodes:[]});
  if(typeof text!=="string"||text.length>4096)return fail("Source exceeds 4096 code units");
  let root;
  try{root=JSON.parse(text)}catch{return fail("Invalid JSON text")}
  const nodes=[],pending=[{value:root,path:"",parent:null,key:"root",depth:0}];
  while(pending.length){
    const {value,path,parent,key,depth}=pending.pop(),type=kind(value);
    if(depth>12)return fail("Depth limit is 12");
    if(nodes.length===256)return fail("Node limit is 256");
    if(type==="number"&&!Number.isFinite(value))return fail("Non-finite number after decoding");
    const entries=type==="object"||type==="array"?Object.entries(value):null;
    const label=entries?entries.length+" entries":JSON.stringify(value);
    nodes.push({path,parent,key,depth,type,label});
    if(entries)for(let i=entries.length-1;i>=0;i--){
      const [k,v]=entries[i];pending.push({value:v,path:path+"/"+escapeToken(k),
        parent:path,key:k,depth:depth+1});
    }
  }
  return {ok:true,nodes,maxDepth:Math.max(...nodes.map(n=>n.depth))};
}
export function lookup(nodes,path){
  if(typeof path!=="string"||path.length>4096||path!==""&&!path.startsWith("/"))return null;
  if(/~(?![01])/.test(path))return null;
  return nodes.find(node=>node.path===path)||null;
}
