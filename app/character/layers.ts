// Illustrated sprite contract: all assets share a 256x256 canvas and pose.
export const layerOrder = ["backHair","body","eyes","brows","mouth","cheeks","bottom","shoes","top","dress","outerwear","frontHair","hat","accessory","bag"] as const;
export type LayerSlot = typeof layerOrder[number];
export type IllustratedLook = Partial<Record<LayerSlot,string>>;
export type IllustratedAsset = { id:string; slot:LayerSlot; src:string; price:number };
export function resolveLayers(look:IllustratedLook, catalog:readonly IllustratedAsset[], owned:readonly string[] = []){
  return layerOrder.flatMap(slot=>{
    if(look.dress && (slot==="top" || slot==="bottom")) return [];
    const asset=catalog.find(a=>a.slot===slot && a.id===look[slot] && (a.price===0 || owned.includes(a.id)));
    return asset?[asset]:[];
  });
}
export function selectLayer(look:IllustratedLook, slot:LayerSlot, id:string|null):IllustratedLook {
  const next={...look};
  if(id===null) delete next[slot]; else next[slot]=id;
  if(id!==null && slot==="dress"){delete next.top;delete next.bottom;}
  if(id!==null && (slot==="top"||slot==="bottom")) delete next.dress;
  return next;
}
export const illustratedCatalog: IllustratedAsset[] = [];
