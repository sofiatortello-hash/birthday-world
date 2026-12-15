export type WardrobeItem={id:string;price:number;artworkStatus:"pending"|"ready"};
export type Wallet={coins:number;owned:readonly string[]};
export function purchaseWardrobeItem(wallet:Wallet,item:WardrobeItem):{ok:boolean;reason:string;wallet:Wallet}{
 if(!Number.isSafeInteger(wallet.coins)||wallet.coins<0||!Number.isSafeInteger(item.price)||item.price<0||!item.id)return {ok:false,reason:"Invalid purchase",wallet};
 if(item.artworkStatus!=="ready")return {ok:false,reason:"Coming soon",wallet};
 if(wallet.owned.includes(item.id))return {ok:false,reason:"Already owned",wallet};
 if(wallet.coins<item.price)return {ok:false,reason:"Not enough coins",wallet};
 return {ok:true,reason:"Unlocked",wallet:{coins:wallet.coins-item.price,owned:[...wallet.owned,item.id]}};
}
