import {type ArtworkPlacement} from "./rig";
// Illustrated sprite contract: all assets share a 256x256 canvas and pose.
export const layerOrder = ["backHair","body","eyes","brows","mouth","cheeks","bottom","shoes","top","dress","outerwear","frontHair","hat","accessory","bag"] as const;
export type LayerSlot = typeof layerOrder[number];
export type IllustratedLook = Partial<Record<LayerSlot,string>>;
export type IllustratedAsset = { id:string; slot:LayerSlot; src:string; price:number; placement?:ArtworkPlacement };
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
export const illustratedCatalog: IllustratedAsset[] = [
  {
    "id": "body-light",
    "slot": "body",
    "src": "/assets/public/assets/illustrated/body-light.png",
    "price": 0
  },
  {
    "id": "body-warm",
    "slot": "body",
    "src": "/assets/public/assets/illustrated/body-warm.png",
    "price": 0
  },
  {
    "id": "body-tan",
    "slot": "body",
    "src": "/assets/public/assets/illustrated/body-tan.png",
    "price": 0
  },
  {
    "id": "body-deep",
    "slot": "body",
    "src": "/assets/public/assets/illustrated/body-deep.png",
    "price": 0
  },
  {
    "id": "hair-blonde",
    "slot": "frontHair",
    "src": "/assets/public/assets/illustrated/hair-blonde.png",
    "price": 0
  },
  {
    "id": "hair-floral",
    "slot": "frontHair",
    "src": "/assets/public/assets/illustrated/hair-floral.png",
    "price": 0
  },
  {
    "id": "hair-lavender",
    "slot": "frontHair",
    "src": "/assets/public/assets/illustrated/hair-lavender.png",
    "price": 0
  },
  {
    "id": "hair-tousled",
    "slot": "frontHair",
    "src": "/assets/public/assets/illustrated/hair-tousled.png",
    "price": 0
  },
  {
    "id": "outfit-artist",
    "slot": "dress",
    "src": "/assets/public/assets/illustrated/outfit-artist.png",
    "price": 0
  },
  {
    "id": "outfit-baker",
    "slot": "dress",
    "src": "/assets/public/assets/illustrated/outfit-baker.png",
    "price": 0
  },
  {
    "id": "outfit-explorer",
    "slot": "dress",
    "src": "/assets/public/assets/illustrated/outfit-explorer.png",
    "price": 0
  },
  {
    "id": "outfit-florist",
    "slot": "dress",
    "src": "/assets/public/assets/illustrated/outfit-florist.png",
    "price": 0
  },
  {
    "id": "hat-beret",
    "slot": "hat",
    "src": "/assets/public/assets/illustrated/hat-beret.png",
    "price": 0
  },
  {
    "id": "hat-explorer",
    "slot": "hat",
    "src": "/assets/public/assets/illustrated/hat-explorer.png",
    "price": 0
  },
  {
    "id": "hat-flower",
    "slot": "hat",
    "src": "/assets/public/assets/illustrated/hat-flower.png",
    "price": 0
  },
  {
    "id": "accessory-bow",
    "slot": "accessory",
    "src": "/assets/public/assets/illustrated/accessory-bow.png",
    "price": 0
  }
];
export const starterLook: IllustratedLook = {body:'body-light',frontHair:'hair-blonde',dress:'outfit-florist'};

