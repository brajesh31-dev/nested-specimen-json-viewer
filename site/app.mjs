import {samples,inspect,lookup} from "./model.mjs";
const $=id=>document.getElementById(id);
const editor=$("source"),tree=$("tree"),initial=samples.cabinet;
let applied=initial,history=[],nodes=[];
function element(tag,text){
  const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;
}
function render(){
  const result=inspect(applied);nodes=result.nodes;
  tree.replaceChildren();$("undo").disabled=!history.length;
  $("error").textContent=result.ok?"":result.error;
  $("receipt").textContent=result.ok?
    nodes.length+" nodes / depth "+result.maxDepth:"No tree";
  $("result").textContent="Choose a literal pointer";
  if(!result.ok)return;
  const lists=new Map(),rootList=element("ul");rootList.className="tree-list";tree.append(rootList);
  for(const n of nodes){
    const li=element("li"),label=n.key+" · "+n.type+" · "+n.label;
    li.dataset.path=n.path;li.dataset.type=n.type;
    const parent=n.parent===null?rootList:lists.get(n.parent);
    parent.append(li);
    if(n.type==="array"||n.type==="object"){
      const details=element("details"),summary=element("summary",label);
      details.open=n.depth===0;const sub=element("ul");
      details.append(summary,sub);li.append(details);lists.set(n.path,sub);
    }else li.append(element("span",label));
    const pointer=element("button",n.path||"(root)");
    pointer.type="button";pointer.className="pointer";
    pointer.addEventListener("click",()=>{$("path").value=n.path;find()});
    li.append(pointer);
  }
}
function find(){
  const n=lookup(nodes,$("path").value);
  $("result").textContent=n?n.type+" · "+n.label:"Pointer not found";
}
function sync(){editor.value=applied;$("status").textContent="Applied source";render()}
editor.addEventListener("input",()=>$("status").textContent="Draft not applied");
$("sample").addEventListener("change",e=>{
  editor.value=samples[e.target.value];$("status").textContent="Draft not applied";
});
$("apply").addEventListener("click",()=>{
  if(editor.value!==applied){history.push(applied);if(history.length>20)history.shift();applied=editor.value}
  sync();
});
$("undo").addEventListener("click",()=>{if(history.length){applied=history.pop();sync()}});
$("reset").addEventListener("click",()=>{
  history=[];applied=initial;$("sample").value="cabinet";$("path").value="";sync();
});
$("find").addEventListener("click",find);
$("path").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();find()}});
const preset=new URLSearchParams(location.search).get("sample");
if(Object.hasOwn(samples,preset)){applied=samples[preset];$("sample").value=preset}
sync();
