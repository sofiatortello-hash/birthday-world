"use client";
import {useMemo,useState,useEffect} from "react";
import PalettePreview from "../PalettePreview";
import type {PalettePair,RGB} from "../palette";
const presets=["preset-1","preset-2","preset-3","preset-4"];
export default function PaletteLab(){
 const [preset,setPreset]=useState(presets[0]);
 const src="/assets/characters/"+preset+".png";
 const [colors,setColors]=useState<RGB[]>([]);
 const [selected,setSelected]=useState<number[]>([]);
 const [target,setTarget]=useState("#9566b5");
 useEffect(()=>{let active=true;const img=new Image();img.onload=()=>{if(!active)return;const c=document.createElement("canvas");c.width=img.naturalWidth;c.height=img.naturalHeight;const ctx=c.getContext("2d");if(!ctx)return;ctx.drawImage(img,0,0);const d=ctx.getImageData(0,0,c.width,c.height).data;const counts=new Map<string,number>();for(let i=0;i<d.length;i+=4){if(d[i+3]!==255)continue;const k=[d[i],d[i+1],d[i+2]].join(",");counts.set(k,(counts.get(k)??0)+1);}setColors([...counts].sort((a,b)=>b[1]-a[1]).slice(0,64).map(([k])=>k.split(",").map(Number) as unknown as RGB));};img.src=src;return()=>{active=false};},[src]);
 const pairs=useMemo<PalettePair[]>(()=>selected.flatMap(i=>{const from=colors[i];if(!from)return [];const rgb=[1,3,5].map(j=>parseInt(target.slice(j,j+2),16));const light=(from[0]+from[1]+from[2])/3/128;const to=rgb.map(v=>Math.min(255,Math.round(v*light))) as unknown as RGB;return [{from,to}];}),[selected,colors,target]);
 return <main className="mx-auto max-w-3xl space-y-4 p-6"><h1 className="text-2xl font-bold">Character Palette Lab</h1><p>Development preview only. Select original colors to test replacements. Your saved game is not changed.</p><div className="grid grid-cols-4 gap-2">{presets.map(p=><button type="button" key={p} aria-pressed={preset===p} onClick={()=>{setSelected([]);setColors([]);setPreset(p)}} className={"rounded border p-2 "+(preset===p?"ring-2 ring-yellow-400":"")}><img src={"/assets/characters/"+p+".png"} alt={p}/></button>)}</div><PalettePreview src={src} pairs={pairs}/><label>Target color <input type="color" value={target} onChange={e=>setTarget(e.target.value)}/></label><div className="grid grid-cols-8 gap-2">{colors.map((c,i)=><button key={i} type="button" aria-label={c.join(",")} aria-pressed={selected.includes(i)} onClick={()=>setSelected(s=>s.includes(i)?s.filter(n=>n!==i):[...s,i])} style={{backgroundColor:"rgb("+c.join(",")+")"}} className={"aspect-square rounded border "+(selected.includes(i)?"ring-4 ring-yellow-400":"")}/>)}</div><button type="button" onClick={()=>setSelected([])}>Reset colors</button></main>;
}
