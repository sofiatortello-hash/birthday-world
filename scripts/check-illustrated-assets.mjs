import {readFileSync,existsSync} from "node:fs";
const names=["body-light","body-warm","body-tan","body-deep","hair-blonde","hair-floral","hair-lavender","hair-tousled","outfit-artist","outfit-baker","outfit-explorer","outfit-florist","hat-beret","hat-explorer","hat-flower","accessory-bow"];
let failed=false;
for(const name of names){
 const path=new URL("../public/assets/public/assets/illustrated/"+name+".png",import.meta.url);
 if(!existsSync(path)){console.error("Missing:",name);failed=true;continue;}
 const b=readFileSync(path);
 if(b.length<33||b.subarray(0,8).toString("hex")!=="89504e470d0a1a0a"||b.readUInt32BE(16)!==256||b.readUInt32BE(20)!==256||![4,6].includes(b[25])){console.error("Expected 256x256 alpha PNG:",name);failed=true;}
 else console.log("OK:",name);
}
if(failed)process.exitCode=1;
