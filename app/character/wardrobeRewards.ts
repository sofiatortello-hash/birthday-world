export type RewardRule={id:string;itemId:string;trigger:"birthday"|"quest"|"season";key:string};
export const wardrobeRewards:readonly RewardRule[]=[
{id:"birthday-gift",itemId:"birthday-crown",trigger:"birthday",key:"birthday"},
{id:"forest-quest",itemId:"forest-mage",trigger:"quest",key:"forest-quest"},
{id:"winter-event",itemId:"winter-coat",trigger:"season",key:"winter"},
{id:"spring-event",itemId:"spring-coat",trigger:"season",key:"spring"}
];
export function claimWardrobeRewards(owned:readonly string[],completed:readonly string[],ready:readonly string[],event:{trigger:RewardRule["trigger"];key:string}){
 const nextOwned=new Set(owned),nextCompleted=new Set(completed),unlocked:string[]=[];
 for(const rule of wardrobeRewards){
 if(rule.trigger!==event.trigger||rule.key!==event.key||nextCompleted.has(rule.id)||!ready.includes(rule.itemId))continue;
 nextCompleted.add(rule.id);
 if(!nextOwned.has(rule.itemId)){nextOwned.add(rule.itemId);unlocked.push(rule.itemId);}
 }
 return {owned:[...nextOwned],completed:[...nextCompleted],unlocked};
}
