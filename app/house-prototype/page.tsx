"use client";

import { useState } from "react";

type Floor = "ground" | "upper" | "basement" | "garden";
const rooms: Record<Floor, string[]> = {
  ground: ["Kitchen", "Living room", "Bathroom"],
  upper: ["Your bedroom", "Bathroom"],
  basement: ["Basement"],
  garden: ["Garden"],
};
const links: Record<Floor, {to: Floor; label: string}[]> = {
  ground: [{to:"upper",label:"Stairs upstairs"},{to:"basement",label:"Stairs downstairs"},{to:"garden",label:"Patio door"}],
  upper: [{to:"ground",label:"Stairs downstairs"}],
  basement: [{to:"ground",label:"Stairs upstairs"}],
  garden: [{to:"ground",label:"Back door"}],
};
const names: Record<Floor,string> = {ground:"Ground floor",upper:"Second floor",basement:"Basement",garden:"Backyard"};

export default function HousePrototype() {
  const [floor,setFloor] = useState<Floor>("upper");
  const [room,setRoom] = useState("Your bedroom");
  return <main className="min-h-screen bg-[#292338] p-4 text-[#fff1dc] sm:p-8">
    <div className="mx-auto max-w-3xl space-y-5">
      <header><p className="text-sm text-[#e5bd83]">Birthday World · Development prototype</p><h1 className="font-serif text-3xl">The Birthday House</h1><p>Explore one floor at a time.</p></header>
      <section key={floor} aria-label={names[floor]} className="rounded-xl border-2 border-[#a68168] bg-[#49394c] p-4">
        <h2 className="mb-4 text-xl">{names[floor]}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {rooms[floor].map(name=><button key={name} aria-pressed={room===name} onClick={()=>setRoom(name)} className={"min-h-28 rounded-lg border p-4 text-left "+(room===name?"border-[#f5cf91] bg-[#73576a]":"border-[#997d77] bg-[#40354c]")}>{name}</button>)}
          {links[floor].map(link=><button key={link.to} onClick={()=>{setFloor(link.to);setRoom(rooms[link.to][0]);}} className="min-h-20 rounded-lg border border-[#e5bd83] bg-[#5b474a] p-4 text-left">{link.label}</button>)}
        </div>
      </section>
      <p role="status">Current location: {room}</p>
      <p className="text-sm text-[#e5bd83]">Layout test only. Walking, artwork, dialogue and save integration are not implemented in this prototype.</p>
    </div>
  </main>;
}
