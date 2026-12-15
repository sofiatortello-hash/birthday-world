import {replacePalette,replaceRegionPalette,type PalettePair} from "./palette";
export async function recolorSprite(src:string,pairs:readonly PalettePair[]):Promise<string>{
 const img=await new Promise<HTMLImageElement>((resolve,reject)=>{
  const image=new Image();
  image.onload=()=>resolve(image);
  image.onerror=()=>reject(new Error("Character artwork could not be loaded."));
  image.src=src;
 });
 const canvas=document.createElement("canvas");
 canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
 const ctx=canvas.getContext("2d");
 if(!ctx)throw new Error("Canvas unavailable.");
 ctx.imageSmoothingEnabled=false;
 ctx.drawImage(img,0,0);
 const original=ctx.getImageData(0,0,canvas.width,canvas.height);
 ctx.putImageData(replacePalette(original,pairs),0,0);
 return canvas.toDataURL("image/png");
}

export async function recolorRegions(src:string,regions:readonly {maskSrc:string;pairs:readonly PalettePair[]}[]):Promise<string>{
 const load=(url:string)=>new Promise<HTMLImageElement>((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error("Unable to load "+url));img.src=url;});
 const original=await load(src);
 const canvas=document.createElement("canvas");canvas.width=original.naturalWidth;canvas.height=original.naturalHeight;
 const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas unavailable.");
 ctx.drawImage(original,0,0);
 let pixels=ctx.getImageData(0,0,canvas.width,canvas.height);
 for(const region of regions){
 const mask=await load(region.maskSrc);
 if(mask.naturalWidth!==canvas.width||mask.naturalHeight!==canvas.height)throw new Error("Mask dimensions must match sprite.");
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(mask,0,0);
 pixels=replaceRegionPalette(pixels,ctx.getImageData(0,0,canvas.width,canvas.height),region.pairs);
 }
 ctx.putImageData(pixels,0,0);return canvas.toDataURL("image/png");
}
