import {type IllustratedAsset,type IllustratedLook,type LayerSlot,selectLayer} from "./layers";
export function randomLook(catalog:readonly IllustratedAsset[],owned:readonly string[],ready:readonly string[],current:IllustratedLook,random:()=>number=Math.random):IllustratedLook{
 const available=catalog.filter(a=>ready.includes(a.id)&&(a.price===0||owned.includes(a.id)));
 const pick=(slot:LayerSlot)=>{const items=available.filter(a=>a.slot===slot);return items.length?items[Math.min(items.length-1,Math.max(0,Math.floor(random()*items.length)))].id:null;};
 let look={...current};
 const dress=pick("dress"),top=pick("top"),bottom=pick("bottom");
 if(dress&&(!(top&&bottom)||random()<.5))look=selectLayer(look,"dress",dress);
 else if(top&&bottom){look=selectLayer(look,"top",top);look=selectLayer(look,"bottom",bottom);}
 for(const slot of ["shoes","outerwear","hat","accessory","bag"] as const){const id=pick(slot);look=selectLayer(look,slot,id&&random()<.7?id:null);}
 return look;
}
