import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const ast=ts.createSourceFile("page.tsx",fs.readFileSync(new URL("../app/play/page.tsx",import.meta.url),"utf8"),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
const counts={valleySpecies:6,dinosaurResidents:6,dinosaurQuests:6,sanctuaryUpgrades:6,prehistoricShop:12,dinosaurFinales:5};
const declarations=new Map();
function visit(n){if(ts.isVariableDeclaration(n)&&Object.hasOwn(counts,n.name.getText(ast))){const name=n.name.getText(ast);assert.ok(!declarations.has(name),"Duplicate "+name);declarations.set(name,n.initializer.getText(ast));}ts.forEachChild(n,visit);}
visit(ast);
assert.equal(declarations.size,Object.keys(counts).length);
const js=ts.transpileModule([...declarations].map(([name,value])=>"export const "+name+"="+value+";").join("\n"),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const c=await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));
for(const [name,count] of Object.entries(counts)){assert.equal(c[name].length,count,name);assert.equal(new Set(c[name].map(x=>x.id)).size,count,name+" unique IDs");}
const places=["Fossil Grove","Hatchling Nest","Ancient Volcano"];
for(const q of c.dinosaurQuests){assert.ok(c.dinosaurResidents.some(d=>d.id===q.id));assert.ok(places.includes(q.target));assert.ok(q.reward>0);}
for(const d of c.dinosaurResidents)assert.ok(places.includes(d.place));
for(const item of [...c.sanctuaryUpgrades,...c.prehistoricShop])assert.ok(Number.isSafeInteger(item.price)&&item.price>=0);
assert.equal(c.dinosaurQuests.reduce((n,q)=>n+q.reward,0),450);
assert.equal(c.sanctuaryUpgrades.reduce((n,u)=>n+u.price,0),425);
console.log("Dinosaur Valley catalog checks passed.");

 // Animal Kingdom catalog and embedded PNG integrity checks.
 const animalDeclarations=new Map();
 function animalVisit(n){if(ts.isVariableDeclaration(n)&&["kingdomQuestSpots","kingdomFavors","kingdomSpriteData"].includes(n.name.getText(ast)))animalDeclarations.set(n.name.getText(ast),n.initializer.getText(ast));ts.forEachChild(n,animalVisit);}
 animalVisit(ast);
 assert.equal(animalDeclarations.size,3);
 const animalJs=ts.transpileModule([...animalDeclarations].map(([name,value])=>"export const "+name+"="+value+";").join("\n"),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
 const animal=await import("data:text/javascript;base64,"+Buffer.from(animalJs).toString("base64"));
 const owners=["Mina","Bruno","Pipo","Nora","Milo"];
 assert.deepEqual(animal.kingdomQuestSpots.map(s=>s.owner),owners);
 assert.deepEqual(Object.keys(animal.kingdomFavors),owners);
 assert.equal(new Set(animal.kingdomQuestSpots.map(s=>s.name)).size,5);
 assert.equal(animal.kingdomSpriteData.length,5);
 for(const spot of animal.kingdomQuestSpots){assert.ok(Number.isFinite(spot.x)&&Number.isFinite(spot.y));const q=animal.kingdomFavors[spot.owner];assert.equal(q.choices.length,2);assert.ok([0,1].includes(q.answer));assert.ok(q.title&&q.success);}
 for(const encoded of animal.kingdomSpriteData){const png=Buffer.from(encoded,"base64");assert.equal(png.subarray(0,8).toString("hex"),"89504e470d0a1a0a");assert.equal(png.readUInt32BE(16),32);assert.equal(png.readUInt32BE(20),32);}
 console.log("Animal Kingdom catalog and sprite header checks passed.");

 // Verify treasure economy, accessory slots and legacy save migration.
 const extraNames=["animalTreasures","animalTreasureSprites","animalBoutique","animalNeckIds","animalAccessorySprites","equippedAnimal","equipAnimal"];
 const extra=new Map();
 function extraVisit(n){if(ts.isVariableDeclaration(n)&&extraNames.includes(n.name.getText(ast)))extra.set(n.name.getText(ast),"export const "+n.name.getText(ast)+"="+n.initializer.getText(ast)+";");if(ts.isFunctionDeclaration(n)&&n.name&&extraNames.includes(n.name.getText(ast)))extra.set(n.name.getText(ast),"export "+n.getText(ast));ts.forEachChild(n,extraVisit);}
 extraVisit(ast);
 assert.equal(extra.size,extraNames.length);
 const extraJs=ts.transpileModule([...extra.values()].join("\n"),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
 const a=await import("data:text/javascript;base64,"+Buffer.from(extraJs).toString("base64"));
 assert.equal(a.animalTreasures.length,3);
 assert.equal(new Set(a.animalTreasures.map(t=>t.name)).size,3);
 assert.equal(a.animalTreasures.reduce((n,t)=>n+t.reward,0),75);
 assert.equal(a.animalBoutique.length,7);
 assert.equal(a.animalAccessorySprites.length,7);
 assert.equal(a.animalTreasureSprites.length,6);
 for(const [sprites,dimensions] of [[a.animalTreasureSprites,Array.from({length:6},()=>[32,32])],[a.animalAccessorySprites,[[24,24],[24,24],[24,24],[24,23],[24,23],[24,23],[23,24]]]])for(const [i,encoded] of sprites.entries()){const png=Buffer.from(encoded,"base64");assert.equal(png.subarray(0,8).toString("hex"),"89504e470d0a1a0a");assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],dimensions[i],"Sprite dimensions at index "+i);}
 const legacy={animalAccessory:"bow",coins:100};
 assert.equal(a.equippedAnimal(legacy,true),"bow");
 assert.equal(a.equippedAnimal(legacy,false),null);
 assert.deepEqual(a.equipAnimal(legacy,"medal"),legacy);
 const royal=a.equipAnimal(a.equipAnimal({...legacy,animalRoyalChest:true},"medal"),"royal");
 assert.equal(a.equippedAnimal(royal,true),"medal");
 assert.equal(a.equippedAnimal(royal,false),"royal");
 assert.equal(royal.coins,100);
 assert.equal(a.equippedAnimal(a.equipAnimal(royal,"medal"),true),null);
 console.log("Animal Kingdom treasure and accessory regression checks passed.");

 // Exploration catalog and passport sprite layout.
 const exploration=new Map();
 function explorationVisit(n){if(ts.isVariableDeclaration(n)&&["discoveryRegions","explorerMilestones"].includes(n.name.getText(ast)))exploration.set(n.name.getText(ast),n.initializer.getText(ast));ts.forEachChild(n,explorationVisit);}
 explorationVisit(ast);
 assert.equal(exploration.size,2);
 const explorationJs=ts.transpileModule([...exploration].map(([name,value])=>"export const "+name+"="+value+";").join("\n"),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
 const e=await import("data:text/javascript;base64,"+Buffer.from(explorationJs).toString("base64"));
 assert.deepEqual(e.discoveryRegions.map(r=>r.id),["town","forest","mountain","beach","farm","mushroom","forgotten","animal","academy","astral","prehistoric"]);
 assert.equal(new Set(e.discoveryRegions.map(r=>r.name)).size,11);
 assert.deepEqual(e.explorerMilestones.map(m=>m.count),[3,6,9,11]);
 assert.equal(e.explorerMilestones.reduce((sum,m)=>sum+m.reward,0),300);
 const sheet=ast.getFullText().match(/backgroundImage:"url\(data:image\/png;base64,([A-Za-z0-9+/=]+)\)"/);
 assert.ok(sheet,"Passport sheet missing");
 const passportPng=Buffer.from(sheet[1],"base64");
 assert.equal(passportPng.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
 assert.deepEqual([passportPng.readUInt32BE(16),passportPng.readUInt32BE(20)],[64,48]);
 console.log("World exploration catalog and passport sprite header checks passed.");
