"use client";
import {useState} from "react";
import {purchaseWardrobeItem} from "../wardrobePurchase";
import {claimWardrobeRewards} from "../wardrobeRewards";
import {wardrobePlan} from "../wardrobePlan";
const items=[{id:"demo-shirt",name:"Demo Linen Shirt",price:0,artworkStatus:"ready" as const},{id:"demo-coat",name:"Demo Coat",price:150,artworkStatus:"ready" as const},{id:"birthday-crown",name:"Demo Birthday Crown",price:0,artworkStatus:"ready" as const},...wardrobePlan];
export default function WardrobeLab(){
 const [wallet,setWallet]=useState({coins:500,owned:[] as readonly string[]});
 const [completed,setCompleted]=useState<string[]>([]);
 const [equipped,setEquipped]=useState("");
 const [notice,setNotice]=useState("");
 return <main className="mx-auto max-w-3xl p-6 space-y-4"><h1 className="text-2xl font-bold">Wardrobe Sandbox</h1><p>Test data only. No actual artwork or saved game changes.</p><p>Coins: {wallet.coins} · Equipped: {equipped||"None"}</p><button className="border rounded p-2" onClick={()=>{const r=claimWardrobeRewards(wallet.owned,completed,["birthday-crown"],{trigger:"birthday",key:"birthday"});setWallet({...wallet,owned:r.owned});setCompleted(r.completed);setNotice(r.unlocked.length?"Birthday reward unlocked":"No new reward")}}>Simulate birthday</button><p role="status">{notice}</p><div className="grid grid-cols-2 gap-3">{items.map(item=><article key={item.id} className="border rounded p-3"><h2>{item.name}</h2><p>{item.artworkStatus==="pending"?"Coming soon":item.id==="birthday-crown"?"Birthday reward":item.price+" coins"}</p><button className="border rounded p-2" disabled={item.artworkStatus==="pending"||(item.id==="birthday-crown"&&!wallet.owned.includes(item.id))} onClick={()=>{if(wallet.owned.includes(item.id)){setEquipped(item.name);setNotice("Equipped in sandbox");return;}const r=purchaseWardrobeItem(wallet,item);setWallet(r.wallet);setNotice(r.reason);}}>{wallet.owned.includes(item.id)?"Equip":"Unlock"}</button></article>)}</div><button onClick={()=>{setWallet({coins:500,owned:[]});setCompleted([]);setEquipped("");setNotice("Sandbox reset")}}>Reset sandbox</button></main>;
}
