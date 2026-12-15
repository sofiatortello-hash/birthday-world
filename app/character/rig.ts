// All coordinates refer to the same 256px reference pose.
export const spriteRig = {
 width:256,height:256,
 anchors:{head:{x:146,y:83},neck:{x:146,y:128},waist:{x:145,y:173},feet:{x:145,y:237}},
} as const;
export type ArtworkPlacement={x:number;y:number;width:number;height:number};
export function placementFromAnchor(anchor:keyof typeof spriteRig.anchors, pivot:{x:number;y:number},size:{width:number;height:number}):ArtworkPlacement{
 const target=spriteRig.anchors[anchor];
 return {x:target.x-pivot.x,y:target.y-pivot.y,width:size.width,height:size.height};
}
export function validPlacement(p:ArtworkPlacement):boolean{
 return [p.x,p.y,p.width,p.height].every(Number.isFinite)&&p.width>0&&p.height>0&&p.x>=0&&p.y>=0&&p.x+p.width<=spriteRig.width&&p.y+p.height<=spriteRig.height;
}
