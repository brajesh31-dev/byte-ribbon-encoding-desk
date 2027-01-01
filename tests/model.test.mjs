import {test} from "node:test";
import assert from "node:assert/strict";
import {inspect} from "../site/model.mjs";
const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
// Independent code-point UTF-8 and arithmetic quartet oracle.
function oracle(s){
  const bytes=[];
  for(const char of s){
    const c=char.codePointAt(0);
    if(c<128)bytes.push(c);
    else if(c<2048)bytes.push(192+(c>>6),128+(c&63));
    else if(c<65536)bytes.push(224+(c>>12),128+((c>>6)&63),128+(c&63));
    else bytes.push(240+(c>>18),128+((c>>12)&63),128+((c>>6)&63),128+(c&63));
  }
  let encoded="";
  for(let i=0;i<bytes.length;i+=3){
    const a=bytes[i],b=bytes[i+1]??0,c=bytes[i+2]??0;
    encoded+=alphabet[Math.floor(a/4)]+alphabet[(a%4)*16+Math.floor(b/16)];
    encoded+=i+1<bytes.length?alphabet[(b%16)*4+Math.floor(c/64)]:"=";
    encoded+=i+2<bytes.length?alphabet[c%64]:"=";
  }
  return {bytes,encoded};
}
test("independent UTF-8 and arithmetic encoding oracle",()=>{
  let count=0;
  function verify(s){
    const r=inspect(s),o=oracle(s);assert.equal(r.ok,true);
    assert.deepEqual(r.bytes,o.bytes);assert.equal(r.encoded,o.encoded);
    assert.equal(r.decoded,s);assert.equal(r.padding,(o.encoded.match(/=+$/)||[""])[0].length);
    for(const g of r.groups){
      assert.equal(g.sextets.length+g.padding,4);
      assert.equal(g.sextets.map(x=>x.bits.slice(0,6-x.added)).join(""),g.bits);
      for(const x of g.sextets)assert.equal(alphabet[x.value],x.char);
    }
    count++;
  }
  const tokens=["A","z","0"," ","é","Ω","中","😀","\n","!","~"];
  function walk(s,level){verify(s);if(level<3)for(const token of tokens)walk(s+token,level+1)}
  walk("",0);
  for(let i=0;i<128;i++)verify(String.fromCharCode(i));
  assert.equal(count,1592);
});
test("known exact examples and bounds",()=>{
  for(const [s,out,pad] of [["","",0],["A","QQ==",2],["AB","QUI=",1],
    ["ABC","QUJD",0],["Aé","QcOp",0]]){
    const r=inspect(s);assert.equal(r.encoded,out);assert.equal(r.padding,pad);
  }
  assert.equal(inspect("a".repeat(25)).ok,false);
  assert.equal(inspect("\ud800").ok,false);assert.equal(inspect("\udc00").ok,false);
  assert.equal(inspect("😀".repeat(12)).ok,true);
  assert.equal(inspect("A").groups[0].sextets[1].added,4);
  assert.equal(inspect("AB").groups[0].sextets[2].added,2);
});
