"use client";
import {useState} from "react";
import IllustratedPreview from "./IllustratedPreview";
import {layerOrder,selectLayer,type IllustratedLook,type IllustratedAsset,type LayerSlot} from "./layers";
export default function IllustratedEditor({catalog,initialLook={},owned=[],onConfirm}:{catalog:readonly IllustratedAsset[];initialLook?:IllustratedLook;owned?:readonly string[];onConfirm:(look:IllustratedLook)=>void}){
 const [look,setLook]=useState<IllustratedLook>(initialLook);
 const [group,setGroup]=useState("Appearance");
 const groups:Record<string,readonly LayerSlot[]>={Appearance:["body","backHair","frontHair","eyes","brows","mouth","cheeks"],Outfits:["top","bottom","dress","outerwear","shoes"],Accessories:["hat","accessory","bag"]};
 const [slot,setSlot]=useState<LayerSlot>("body");
 const available=catalog.filter(a=>a.price===0||owned.includes(a.id));
 const slots=layerOrder.filter(s=>catalog.some(a=>a.slot===s));
 const visible=slots.filter(s=>groups[group].includes(s));
 const active=visible.includes(slot)?slot:visible[0];
 function randomize(){let next:IllustratedLook={};for(const s of slots){const options=available.filter(a=>a.slot===s);if(options.length)next=selectLayer(next,s,options[Math.floor(Math.random()*options.length)].id);}setLook(next);}
 return <section className="space-y-4 rounded-2xl border border-[#d9ad83] bg-[#40354c] p-4 text-[#fff4df]">
 <h2 className="text-center font-serif text-2xl font-bold text-[#ffe0a0]">Customize Your Character</h2>
 <div className="grid grid-cols-3 gap-2">{Object.keys(groups).map(g=><button type="button" key={g} aria-pressed={group===g} onClick={()=>setGroup(g)} className={`rounded-lg border border-[#d9ad83] px-2 py-3 text-sm ${group===g?"bg-[#eac17b] text-[#40354c]":"bg-[#594054]"}`}>{g}</button>)}</div>
 <IllustratedPreview look={look} catalog={catalog} owned={owned}/>
 <div className="flex flex-wrap gap-2">{visible.map(s=><button type="button" key={s} aria-pressed={active===s} onClick={()=>setSlot(s)} className={active===s?"rounded bg-[#79536a] p-2":"rounded border p-2"}>{({body:"Skin & Face",frontHair:"Hairstyle",backHair:"Back Hair",dress:"Outfits",hat:"Hats",accessory:"Accessories"} as Partial<Record<LayerSlot,string>>)[s]??s}</button>)}</div>
 <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{catalog.filter(a=>a.slot===active).map(a=><button type="button" key={a.id} disabled={!available.includes(a)} aria-pressed={look[a.slot]===a.id} onClick={()=>setLook(old=>selectLayer(old,a.slot,a.id))} className="rounded border p-2 disabled:opacity-40"><img src={a.src} alt="" className="aspect-square w-full object-contain"/><span className="text-xs">{a.id.replace(/-/g," ")}</span>{!available.includes(a)&&<span className="block text-xs">{a.price} BC</span>}</button>)}</div>
 {active&&active!=="body"&&<button type="button" onClick={()=>setLook(old=>selectLayer(old,active,null))}>Remove selected layer</button>}
 <div className="flex flex-wrap gap-3"><button type="button" disabled={!available.length} onClick={randomize}>Randomize</button><button type="button" onClick={()=>setLook(initialLook)}>Reset</button><button type="button" disabled={!available.some(a=>a.slot==="body"&&a.id===look.body)} onClick={()=>onConfirm(look)} className="rounded bg-[#56765d] px-4 py-2">Confirm Character</button></div>
 {!catalog.length&&<p>Illustrated artwork is not installed yet.</p>}
 </section>;
}
