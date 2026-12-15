import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import ts from "typescript";
async function load(name){
 const source=await readFile(new URL("../app/character/"+name+".ts",import.meta.url),"utf8");
 const {outputText}=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}});
 return import("data:text/javascript;base64,"+Buffer.from(outputText).toString("base64"));
}
const {purchaseWardrobeItem:buy}=await load("wardrobePurchase");
const {claimWardrobeRewards:claim}=await load("wardrobeRewards");
const wallet={coins:500,owned:[]};
const coat={id:"coat",price:150,artworkStatus:"ready"};
const purchased=buy(wallet,coat);
assert.equal(purchased.ok,true);
assert.equal(purchased.wallet.coins,350);
assert.deepEqual(purchased.wallet.owned,["coat"]);
assert.equal(buy(purchased.wallet,coat).ok,false);
assert.equal(buy({coins:100,owned:[]},coat).ok,false);
assert.equal(buy(wallet,{...coat,artworkStatus:"pending"}).ok,false);
assert.equal(buy(wallet,{...coat,price:-1}).ok,false);
assert.equal(buy(wallet,{...coat,price:0}).wallet.coins,500);
const event={trigger:"birthday",key:"birthday"};
const reward=claim([],[],["birthday-crown"],event);
assert.deepEqual(reward.unlocked,["birthday-crown"]);
assert.deepEqual(claim(reward.owned,reward.completed,["birthday-crown"],event).unlocked,[]);
assert.deepEqual(claim([],[],[],event).unlocked,[]);
assert.deepEqual(wallet,{coins:500,owned:[]});
console.log("Wardrobe purchase and reward checks passed.");
