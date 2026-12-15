import {resolveLayers,type IllustratedLook,type IllustratedAsset} from "./layers";
export type FavoriteLook={id:string;name:string;look:IllustratedLook};
const key="birthdayWorldFavoriteLooks";
export function readFavorites(storage:Storage):FavoriteLook[]{try{const v=JSON.parse(storage.getItem(key)||"[]");return Array.isArray(v)?v.filter(x=>x&&typeof x.id==="string"&&typeof x.name==="string"&&x.look&&typeof x.look==="object").slice(0,20):[];}catch{return [];}}
export function saveFavorite(storage:Storage,id:string,name:string,look:IllustratedLook,catalog:readonly IllustratedAsset[],owned:readonly string[],ready:readonly string[]):FavoriteLook[]{
 const clean=name.trim().slice(0,40);if(!clean||!id)throw Error("Name required");
 const valid:IllustratedLook={};for(const a of resolveLayers(look,catalog,owned))if(ready.includes(a.id))valid[a.slot]=a.id;
 if(!valid.body)throw Error("A valid body is required");
 const previous=readFavorites(storage);const next=[{id,name:clean,look:valid},...previous.filter(x=>x.id!==id)].slice(0,20);
 storage.setItem(key,JSON.stringify(next));return next;
}
export function deleteFavorite(storage:Storage,id:string){const next=readFavorites(storage).filter(x=>x.id!==id);storage.setItem(key,JSON.stringify(next));return next;}
