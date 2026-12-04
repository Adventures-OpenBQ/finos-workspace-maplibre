import {copyFile, mkdir, readFile, readdir, rm, writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {join, relative} from "node:path";
import {fileURLToPath} from "node:url";
const root = fileURLToPath(new URL(".", import.meta.url));
const out = join(root,"dist");
await rm(join(out,"integrity.json"));
await mkdir(join(out,"licenses"),{recursive:true});
for (const name of ["LICENSE","NOTICE","LICENSING.md"]) await copyFile(join(root,name),join(out,"licenses",name));
await copyFile(join(root,"README.md"),join(out,"README.md"));
const manifest=JSON.parse(await readFile(join(out,"plugin.json"),"utf8"));
const sums=[];
for (const f of await readdir(out,{recursive:true,withFileTypes:true})) {
 if (!f.isFile() || f.name==="plugin.json") continue;
 const path=join(f.parentPath,f.name);
 const hash=createHash("sha256").update(await readFile(path)).digest("hex");
 sums.push(relative(out,path).split("\\").join("/")+"\0"+hash+"\n");
}
manifest.checksum="sha256-"+createHash("sha256").update(sums.sort().join("")).digest("base64url");
await writeFile(join(out,"plugin.json"),JSON.stringify(manifest,null,2)+"\n");
console.log("FINOS package checksum", manifest.checksum);
