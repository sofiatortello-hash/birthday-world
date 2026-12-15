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

// A region mask must match the original sprite dimensions. Its alpha selects pixels.
export function replaceRegionPalette(source:ImageData,mask:ImageData,pairs:readonly PalettePair[]):ImageData{
 if(source.width!==mask.width||source.height!==mask.height)throw new Error("Mask dimensions must match sprite.");
 const changed=replacePalette(source,pairs);
 const data=new Uint8ClampedArray(source.data);
 for(let i=0;i<data.length;i+=4){const weight=mask.data[i+3]/255;if(!weight||!data[i+3])continue;for(let c=0;c<3;c++)data[i+c]=Math.round(data[i+c]*(1-weight)+changed.data[i+c]*weight);}
 return new ImageData(data,source.width,source.height);
}
