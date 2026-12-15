import {selectLayer,type IllustratedLook,type IllustratedAsset,type LayerSlot} from "./layers";
export function availableWardrobe(catalog:readonly IllustratedAsset[],owned:readonly string[],slot?:LayerSlot){
 return catalog.filter(item=>(!slot||item.slot===slot)&&(item.price===0||owned.includes(item.id)));
}
export function equipWardrobeItem(look:IllustratedLook,catalog:readonly IllustratedAsset[],owned:readonly string[],ready:readonly string[],slot:LayerSlot,id:string|null):{ok:boolean;look:IllustratedLook;reason:string}{
 if(id===null){if(slot==="body")return {ok:false,look,reason:"A body is required"};return {ok:true,look:selectLayer(look,slot,null),reason:"Removed"};}
 const item=availableWardrobe(catalog,owned,slot).find(a=>a.id===id);
 if(!item)return {ok:false,look,reason:"Item not owned or unavailable"};
 if(!ready.includes(id))return {ok:false,look,reason:"Artwork not ready"};
 return {ok:true,look:selectLayer(look,slot,id),reason:"Equipped"};
}
