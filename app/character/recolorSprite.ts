import {replacePalette,type PalettePair} from "./palette";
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
