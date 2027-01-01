import {inspect,samples} from "./model.mjs";
const $=id=>document.getElementById(id),initial=samples.triple;
let applied=initial,history=[];
function elem(tag,text,cls){
  const e=document.createElement(tag);
  if(text!==undefined)e.textContent=text;
  if(cls)e.className=cls;return e;
}
function render(){
  const r=inspect(applied);
  $("undo").disabled=!history.length;
  $("blocks").replaceChildren();
  $("error").textContent=r.ok?"":r.error;
  $("receipt").textContent=r.ok?r.bytes.length+" bytes / "+r.groups.length+" blocks / "+r.padding+" padding":"No encoding";
  $("encoded").textContent=r.ok?r.encoded:"—";
  $("decoded").textContent=r.ok?r.decoded:"—";
  $("match").textContent=r.ok&&r.decoded===applied?"Exact round trip":"—";
  if(!r.ok)return;
  for(const [i,g] of r.groups.entries()){
    const card=elem("article",undefined,"block");
    card.append(elem("h3","Block "+(i+1)+" / "+g.encoded));
    const bytes=elem("div",undefined,"bitrow");
    for(const b of g.bytes){
      const chip=elem("span",b.toString(2).padStart(8,"0"),"byte");
      chip.dataset.byte=String(b);bytes.append(chip);
    }
    const sextets=elem("div",undefined,"bitrow");
    for(const s of g.sextets){
      const chip=elem("span",s.bits+" · "+s.char,"sextet");
      if(s.added)chip.append(elem("small"," +"+s.added+" zero bits","added"));
      chip.dataset.bits=s.bits;chip.dataset.added=String(s.added);chip.dataset.value=String(s.value);
      sextets.append(chip);
    }
    for(let j=0;j<g.padding;j++)sextets.append(elem("span","= · pad","padding"));
    card.append(elem("p","8-bit bytes"),bytes,elem("p","6-bit indices"),sextets);
    $("blocks").append(card);
  }
}
function sync(){ $("source").value=applied;$("status").textContent="Applied specimen";render() }
$("source").addEventListener("input",()=>$("status").textContent="Draft not applied");
$("sample").addEventListener("change",e=>{
  $("source").value=samples[e.target.value];$("status").textContent="Draft not applied";
});
$("apply").addEventListener("click",()=>{
  if($("source").value!==applied){history.push(applied);if(history.length>20)history.shift();
    applied=$("source").value}
  sync();
});
$("undo").addEventListener("click",()=>{if(history.length){applied=history.pop();sync()}});
$("reset").addEventListener("click",()=>{
  applied=initial;history=[];$("sample").value="triple";sync();
});
const preset=new URLSearchParams(location.search).get("study");
if(Object.hasOwn(samples,preset)){applied=samples[preset];$("sample").value=preset}
sync();
