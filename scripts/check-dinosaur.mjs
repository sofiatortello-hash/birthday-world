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
