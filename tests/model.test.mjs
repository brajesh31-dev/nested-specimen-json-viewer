import {test} from "node:test";
import assert from "node:assert/strict";
import {inspect,lookup,samples} from "../site/model.mjs";
// Recursive reference built from independently escaped token sequences.
function oracle(v,tokens=[]){
  const type=v===null?"null":Array.isArray(v)?"array":
    Object.prototype.toString.call(v).slice(8,-1).toLowerCase();
  const path=tokens.map(k=>"/"+k.split("~").join("~0").split("/").join("~1")).join("");
  const children=type==="array"?v.map((x,i)=>[String(i),x]):
    type==="object"?Object.keys(v).map(k=>[k,v[k]]):null;
  const out=[{path,parent:tokens.length?path.slice(0,path.lastIndexOf("/")):null,
    key:tokens.at(-1)??"root",depth:tokens.length,type,
    label:children?children.length+" entries":JSON.stringify(v)}];
  if(children)for(const [key,x] of children)out.push(...oracle(x,[...tokens,key]));
  return out;
}
test("independent structured traversal and every literal lookup",()=>{
  const seed=[null,true,false,0,-2,4.5,"text","α","",{},[]],keys=["","0","a/b","~1","~","α"];
  let cases=0;
  for(const a of seed)for(const b of seed)for(const k of keys){
    const v=Object.fromEntries([[k,[a,{nest:b}]],["other",b]]);
    const text=JSON.stringify(v),expected=oracle(v),actual=inspect(text);
    assert.equal(actual.ok,true);assert.deepEqual(actual.nodes,expected);
    assert.equal(actual.maxDepth,Math.max(...expected.map(n=>n.depth)));
    for(const n of expected)assert.deepEqual(lookup(actual.nodes,n.path),n);
    for(const p of ["unknown","/missing","/other/~2","/~","/other/01"])
      assert.equal(lookup(actual.nodes,p),null);
    cases++;
  }
  assert.equal(cases,726);
});
test("primitive, syntax, escaping and bounds",()=>{
  for(const v of [null,true,0,"",[1,2],{}]){
    const a=inspect(JSON.stringify(v));assert.deepEqual(a.nodes,oracle(v));
  }
  const a=inspect(samples.paths);assert.equal(lookup(a.nodes,"/a~1b/~0edge").type,"null");
  assert.equal(lookup(a.nodes,"//0").label,'"zero"');
  assert.equal(lookup(a.nodes,"/tiles/01"),null);
  assert.equal(inspect(samples.malformed).ok,false);
  assert.equal(inspect("1e999").ok,false);
  assert.equal(inspect('"'+ "a".repeat(4095)+'"').ok,false);
  const deep=n=>"[".repeat(n)+"0"+"]".repeat(n);
  assert.equal(inspect(deep(12)).ok,true);assert.equal(inspect(deep(13)).ok,false);
  assert.equal(inspect(JSON.stringify(Array(255).fill(0))).nodes.length,256);
  assert.equal(inspect(JSON.stringify(Array(256).fill(0))).ok,false);
  assert.equal(lookup(inspect('{"constructor":1}').nodes,"/constructor").label,"1");
  assert.equal(lookup(inspect('{}').nodes,"/constructor"),null);
});
