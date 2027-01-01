const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
export const samples={single:"A",pair:"AB",triple:"ABC",unicode:"Aé"};
export function inspect(text){
  if(typeof text!=="string"||text.length>24)return {ok:false,error:"Maximum 24 code units"};
  let uri;
  try{uri=encodeURIComponent(text)}catch{return {ok:false,error:"Unpaired surrogate"}}
  const bytes=[];
  for(let i=0;i<uri.length;i++){
    if(uri[i]==="%"){bytes.push(Number.parseInt(uri.slice(i+1,i+3),16));i+=2}
    else bytes.push(uri.charCodeAt(i));
  }
  const groups=[];
  for(let i=0;i<bytes.length;i+=3){
    const block=bytes.slice(i,i+3),bits=block.map(v=>v.toString(2).padStart(8,"0")).join("");
    const sextets=[];
    for(let j=0;j<bits.length;j+=6){
      const segment=bits.slice(j,j+6),padded=segment.padEnd(6,"0");
      const value=Number.parseInt(padded,2);
      sextets.push({bits:padded,added:6-segment.length,value,char:alphabet[value]});
    }
    const padding=4-sextets.length;
    groups.push({bytes:block,bits,sextets,padding,
      encoded:sextets.map(s=>s.char).join("")+"=".repeat(padding)});
  }
  const encoded=groups.map(g=>g.encoded).join("");
  // Round trip only the just-generated encoding, not an arbitrary supplied encoded string.
  const restored=[];
  for(let i=0;i<encoded.length;i+=4){
    const quartet=encoded.slice(i,i+4),valid=quartet.replace(/=+$/,"");
    let accumulator=0;
    for(const c of valid)accumulator=accumulator*64+alphabet.indexOf(c);
    const shift=(valid.length*6)%8;
    accumulator=Math.floor(accumulator/2**shift);
    const count=Math.floor(valid.length*6/8);
    for(let j=count-1;j>=0;j--)restored.push((accumulator>>> (8*j))&255);
  }
  const decoded=decodeURIComponent(restored.map(v=>"%"+v.toString(16).padStart(2,"0")).join(""));
  return {ok:true,bytes,groups,encoded,decoded,padding:groups.reduce((sum,g)=>sum+g.padding,0)};
}
