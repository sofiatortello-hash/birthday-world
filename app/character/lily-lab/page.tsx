"use client";
import {useEffect,useState} from "react";
import {tintLilyDress} from "../lilyRegions";
const variants=[{name:"Lavender",rgb:[149,102,181]},{name:"Sage",rgb:[119,155,131]},{name:"Blue",rgb:[101,140,184]},{name:"Rose",rgb:[217,143,165]}] as const;
const src="/assets/characters/preset-1.png";
export default function LilyLab(){
 const [images,setImages]=useState<string[]>([]);
 const [error,setError]=useState("");
 useEffect(()=>{let active=true;const img=new Image();img.onerror=()=>{if(active)setError("Original sprite could not be loaded.");};img.onload=()=>{try{const canvas=document.createElement("canvas");canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;const ctx=canvas.getContext("2d");if(!ctx)throw Error("Canvas unavailable");ctx.drawImage(img,0,0);const original=ctx.getImageData(0,0,canvas.width,canvas.height);const results=variants.map(v=>{ctx.putImageData(tintLilyDress(original,v.rgb),0,0);return canvas.toDataURL("image/png");});if(active)setImages(results);}catch(e){if(active)setError(String(e));}};img.src=src;return()=>{active=false};},[]);
 return <main className="mx-auto max-w-4xl p-6"><h1 className="text-2xl font-bold">Lily — Dress Color Study</h1><p>Experimental preview. No changes to your saved character.</p>{error&&<p role="alert">{error}</p>}<div className="grid grid-cols-2 gap-4 sm:grid-cols-3"><figure><img src={src} alt="Original Lily" width={256} height={256}/><figcaption>Original</figcaption></figure>{variants.map((v,i)=><figure key={v.name}>{images[i]?<img src={images[i]} alt={v.name+" dress"} width={256} height={256}/>:<p>Preparing preview…</p>}<figcaption>{v.name}</figcaption></figure>)}</div></main>;
}
