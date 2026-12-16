import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const source = fs.readFileSync(new URL("../app/play/page.tsx", import.meta.url), "utf8");
const ast = ts.createSourceFile("page.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
let rank, finales;
function visit(node) {
  if (ts.isFunctionDeclaration(node) && node.name?.text === "magicRank") rank = node.getText(ast);
  if (ts.isVariableDeclaration(node) && node.name.getText(ast) === "animeFinales") finales = node.initializer.getText(ast);
  ts.forEachChild(node, visit);
}
visit(ast);
assert.ok(rank && finales, "Anime implementation must exist");
const js = ts.transpileModule("export "+rank+"\nexport const finales = "+finales+";", {compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {magicRank,finales: endings} = await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));
assert.equal(magicRank().level,1);
assert.equal(magicRank(["anime-element:fire","anime-element:fire"]).xp,25);
const elements=["fire","water","nature","light","ice","shadow"];
const memories=[...elements.map(x=>"anime-element:"+x),...elements.map(x=>"guardian-victory:"+x),"anime-training-victory"];
assert.equal(magicRank(memories).xp,800);
assert.equal(magicRank(memories).level,5);
assert.equal(magicRank(memories).mana,140);
assert.equal(magicRank(memories).bonus,12);
assert.equal(endings.length,5);
assert.equal(new Set(endings.map(x=>x.id)).size,5);
assert.ok(endings.some(x=>x.id==="eternal-eclipse"));
console.log("Anime rank and ending catalog checks passed.");
