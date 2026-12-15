import {resolveLayers, type IllustratedLook, type IllustratedAsset} from "./layers";
export default function IllustratedPreview({look,catalog,owned=[]}:{look:IllustratedLook;catalog:readonly IllustratedAsset[];owned?:readonly string[]}){
 const layers=resolveLayers(look,catalog,owned);
 return <div role="img" aria-label="Illustrated character preview" className="relative mx-auto aspect-square w-full max-w-64 overflow-hidden rounded-xl bg-[#e9dce5]">
 {layers.map(asset=><img key={asset.id} src={asset.src} alt="" draggable={false} className="pointer-events-none absolute object-contain" style={{left:(asset.placement?.x??0)/256*100+"%",top:(asset.placement?.y??0)/256*100+"%",width:(asset.placement?.width??256)/256*100+"%",height:(asset.placement?.height??256)/256*100+"%"}}/>)}
 </div>;
}
