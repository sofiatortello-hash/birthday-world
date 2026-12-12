"use client";
import {useState} from "react";
import IllustratedPreview from "./IllustratedPreview";
import {layerOrder,selectLayer,type IllustratedLook,type IllustratedAsset,type LayerSlot} from "./layers";
export default function IllustratedEditor({catalog,initialLook={},owned=[],onConfirm}:{catalog:readonly IllustratedAsset[];initialLook?:IllustratedLook;owned?:readonly string[];onConfirm:(look:IllustratedLook)=>void}){
 const [look,setLook]=useState<IllustratedLook>(initialLook);
 const [slot,setSlot]=useState<LayerSlot>("body");
 const available=catalog.filter(a=>a.price===0||owned.includes(a.id));
 const slots=layerOrder.filter(s=>catalog.some(a=>a.slot===s));
 const active=slots.includes(slot)?slot:slots[0];
 function randomize(){let next:IllustratedLook={};for(const s of slots){const options=available.filter(a=>a.slot===s);if(options.length)next=selectLayer(next,s,options[Math.floor(Math.random()*options.length)].id);}setLook(next);}
 return <section className="space-y-4 rounded-2xl border border-[#d9ad83] bg-[#40354c] p-4 text-[#fff4df]">
 <h2 className="text-xl font-bold">Create Your Adventurer</h2>
 <IllustratedPreview look={look} catalog={catalog} owned={owned}/>
 <div className="flex flex-wrap gap-2">{slots.map(s=><button type="button" key={s} aria-pressed={active===s} onClick={()=>setSlot(s)} className={active===s?"rounded bg-[#79536a] p-2":"rounded border p-2"}>{s.replace(/([A-Z])/g," $1")}</button>)}</div>
 <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">{catalog.filter(a=>a.slot===active).map(a=><button type="button" key={a.id} disabled={!available.includes(a)} aria-pressed={look[a.slot]===a.id} onClick={()=>setLook(old=>selectLayer(old,a.slot,a.id))} className="rounded border p-2 disabled:opacity-40"><img src={a.src} alt="" className="aspect-square w-full object-contain"/><span className="text-xs">{a.id.replace(/-/g," ")}</span>{!available.includes(a)&&<span className="block text-xs">{a.price} BC</span>}</button>)}</div>
 {active&&active!=="body"&&<button type="button" onClick={()=>setLook(old=>selectLayer(old,active,null))}>Remove selected layer</button>}
 <div className="flex flex-wrap gap-3"><button type="button" disabled={!available.length} onClick={randomize}>Randomize</button><button type="button" onClick={()=>setLook(initialLook)}>Reset</button><button type="button" disabled={!available.some(a=>a.slot==="body"&&a.id===look.body)} onClick={()=>onConfirm(look)} className="rounded bg-[#56765d] px-4 py-2">Confirm Character</button></div>
 {!catalog.length&&<p>Illustrated artwork is not installed yet.</p>}
 </section>;
}
