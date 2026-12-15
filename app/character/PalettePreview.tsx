"use client";
import {useEffect,useState} from "react";
import {recolorSprite} from "./recolorSprite";
import type {PalettePair} from "./palette";
export default function PalettePreview({src,pairs}:{src:string;pairs:readonly PalettePair[]}){
 const [result,setResult]=useState(src);
 const [error,setError]=useState(false);
 useEffect(()=>{let active=true;setResult(src);setError(false);recolorSprite(src,pairs).then(url=>{if(active)setResult(url)}).catch(()=>{if(active)setError(true)});return()=>{active=false};},[src,pairs]);
 return <section className="grid grid-cols-2 gap-4"><figure><img src={src} alt="Original character"/><figcaption>Original</figcaption></figure><figure><img src={result} alt="Palette variant"/><figcaption>{error?"Preview unavailable":"Color preview"}</figcaption></figure></section>;
}
