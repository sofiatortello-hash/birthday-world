"use client";
import {useEffect,useState} from "react";
import {tintLilyDress,tintLilyHair} from "../lilyRegions";
const variants=[{name:"Lavender",rgb:[149,102,181]},{name:"Sage",rgb:[119,155,131]},{name:"Blue",rgb:[101,140,184]},{name:"Rose",rgb:[217,143,165]}] as const;
const src="/assets/characters/preset-1.png";
export default function LilyLab(){
 const [region,setRegion]=useState<"dress"|"hair">("dress");
 const [hair,setHair]=useState(-1);
 const [dress,setDress]=useState(-1);
 const [combined,setCombined]=useState("");
 const [images,setImages]=useState<string[]>([]);
 const [error,setError]=useState("");
 useEffect(()=>{let active=true;const img=new Image();img.onerror=()=>{if(active)setError("Original sprite could not be loaded.");};img.onload=()=>{try{const canvas=document.createElement("canvas");canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;const ctx=canvas.getContext("2d");if(!ctx)throw Error("Canvas unavailable");ctx.drawImage(img,0,0);const original=ctx.getImageData(0,0,canvas.width,canvas.height);const results=variants.map(v=>{ctx.putImageData((region==="dress"?tintLilyDress:tintLilyHair)(original,v.rgb),0,0);return canvas.toDataURL("image/png");});let look=original;if(hair>=0)look=tintLilyHair(look,variants[hair].rgb);if(dress>=0)look=tintLilyDress(look,variants[dress].rgb);ctx.putImageData(look,0,0);if(active){setImages(results);setCombined(canvas.toDataURL("image/png"));}}catch(e){if(active)setError(String(e));}};img.src=src;return()=>{active=false};},[region,hair,dress]);
 return <main className="mx-auto max-w-4xl p-6"><h1 className="text-2xl font-bold">Lily — Color Study</h1><p>Experimental preview. No changes to your saved character.</p>{error&&<p role="alert">{error}</p>}<section className="my-6 rounded-xl border p-4"><h2 className="text-xl font-bold">Mix your colors</h2><img src={combined||src} alt="Combined character preview" width={256} height={256}/><div className="flex flex-wrap gap-4">{(["Hair","Dress"] as const).map(part=><label key={part}>{part} <select value={part==="Hair"?hair:dress} onChange={e=>(part==="Hair"?setHair:setDress)(Number(e.target.value))}><option value={-1}>Original</option>{variants.map((v,i)=><option key={v.name} value={i}>{v.name}</option>)}</select></label>)}</div><button type="button" onClick={()=>{setHair(-1);setDress(-1)}}>Reset look</button></section><div className="flex gap-3 my-4">{(["dress","hair"] as const).map(part=><button key={part} type="button" aria-pressed={region===part} onClick={()=>{setImages([]);setRegion(part)}} className="rounded border px-4 py-2 capitalize">{part}</button>)}</div><div className="grid grid-cols-2 gap-4 sm:grid-cols-3"><figure><img src={src} alt="Original Lily" width={256} height={256}/><figcaption>Original</figcaption></figure>{variants.map((v,i)=><figure key={v.name}>{images[i]?<img src={images[i]} alt={v.name+" "+region} width={256} height={256}/>:<p>Preparing preview…</p>}<figcaption>{v.name}</figcaption></figure>)}</div></main>;
}
