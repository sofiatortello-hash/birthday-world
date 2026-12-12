import {resolveLayers,illustratedCatalog,type IllustratedLook} from "./layers";

export async function renderIllustratedSprite(look:IllustratedLook,owned:readonly string[]=[]):Promise<string>{
 const layers=resolveLayers(look,illustratedCatalog,owned);
 if(!layers.some(a=>a.slot==="body"))throw new Error("A base character is required.");
 const images=await Promise.all(layers.map(asset=>new Promise<HTMLImageElement>((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>{if(img.naturalWidth!==256||img.naturalHeight!==256)reject(new Error("Invalid artwork dimensions: "+asset.id));else resolve(img);};
  img.onerror=()=>reject(new Error("Unable to load artwork: "+asset.id));
  img.src=asset.src;
 })));
 const canvas=document.createElement("canvas");
 canvas.width=256;canvas.height=256;
 const ctx=canvas.getContext("2d");
 if(!ctx)throw new Error("Character rendering is unavailable.");
 for(const img of images)ctx.drawImage(img,0,0);
 return canvas.toDataURL("image/png");
}
