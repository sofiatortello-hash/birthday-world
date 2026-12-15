export type RGB=readonly [number,number,number];
export type PalettePair={from:RGB;to:RGB};
// Exact palette matching avoids recoloring unrelated pixels by hue.
export function replacePalette(source:ImageData,pairs:readonly PalettePair[]):ImageData{
 const data=new Uint8ClampedArray(source.data);
 const map=new Map(pairs.map(p=>[p.from.join(","),p.to]));
 for(let i=0;i<data.length;i+=4){
  if(data[i+3]===0)continue;
  const replacement=map.get([data[i],data[i+1],data[i+2]].join(","));
  if(replacement){data[i]=replacement[0];data[i+1]=replacement[1];data[i+2]=replacement[2];}
 }
 return new ImageData(data,source.width,source.height);
}
