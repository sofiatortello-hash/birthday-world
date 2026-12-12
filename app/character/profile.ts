import {illustratedCatalog,starterLook,selectLayer,layerOrder,type IllustratedLook} from "./layers";
export type IllustratedAppearance = {version:1;look:IllustratedLook};
export function normalizeAppearance(input:unknown,owned:readonly string[]=[]):IllustratedAppearance{
 const source=input&&typeof input==="object"&&"version" in input&&input.version===1&&"look" in input&&input.look&&typeof input.look==="object"?input.look as Record<string,unknown>:{};
 let look:IllustratedLook={};
 for(const slot of layerOrder){
 const asset=illustratedCatalog.find(a=>a.slot===slot&&a.id===source[slot]&&(a.price===0||owned.includes(a.id)));
 if(asset)look=selectLayer(look,slot,asset.id);
 }
 if(!look.body)look.body=starterLook.body;
 return {version:1,look};
}
export function serializeAppearance(look:IllustratedLook,owned:readonly string[]=[]):string{
 return JSON.stringify(normalizeAppearance({version:1,look},owned));
}
export function deserializeAppearance(value:string,owned:readonly string[]=[]):IllustratedAppearance{
 try{return normalizeAppearance(JSON.parse(value),owned);}catch{return {version:1,look:{...starterLook}};}
}
