import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {build} from "esbuild";

const compiled=await build({entryPoints:["src/shipping/input.ts"],bundle:true,write:false,format:"esm",platform:"node"});
const {shippingInput}=await import("data:text/javascript;base64,"+Buffer.from(compiled.outputFiles[0].contents).toString("base64"));
const port="economy_shipping_port_info_imf_obb_chart",choke="economy_shipping_chokepoint_info_imf_obb_chart";
const captures=[
 ["port_info",port,1978,"Singapore, Singapore","44,369","6fa70c732ee9a145f8d6a111e75af17c13dc600ab8130c926ebf15e998c87bbc"],
 ["port_info-port786",port,117,"Houston (US-TX), United States","7,358","45e7e21da2782dfc76437be7f6343ed3c0fbb9c41f542ac2d0fa869d1700b163"],
 ["chokepoint_info",choke,28,"Suez Canal","19,787","3763e96857a574ad6b563e9c07390249da773b99e417b3eafce7b296c9984d27"]
];
const report=[];
for(const [file,id,count,label,value,hash] of captures){
 const path=join(process.argv[2],file+".json");
 const bytes=await readFile(path);
 assert.equal(createHash("sha256").update(bytes).digest("hex"),hash);
 const body=JSON.parse(bytes),def={shippingWidgetId:id},map=shippingInput(body,def);
 assert.deepEqual(map,shippingInput(body.chart.content,def));
 assert.strictEqual(shippingInput(map,{}),map);
 const points=map.layers[0].points;
 assert.equal(points.length,count);assert.equal(points[0].label,label);assert.ok(points[0].details.includes(value));
 assert(Math.abs(points[0].lat-body.results[0].latitude)<1e-8&&Math.abs(points[0].lon-body.results[0].longitude)<1e-8);
 assert(!/<\/?(?:br|b)\b/i.test(points[0].details));
 if(id===choke){assert.equal(map.table.rows.length,28);assert.equal(map.table.headers.length,8);
  const table=body.chart.content.data.find(trace=>trace.type==="table");
  assert.deepEqual(map.table.rows,Array.from({length:28},(_,i)=>table.cells.values.map(col=>col[i])));
  assert.deepEqual(map.table.headers,table.header.values.map(h=>h.replaceAll(/<[^>]+>/g,"").trim()));
  assert.deepEqual(map.table.rows.slice(0,2).map(r=>r.slice(0,2)),[["Taiwan Strait","88,436"],["Korea Strait","82,119"]]);assert.deepEqual(map.view,{center:[70,20],projection:"globe"});}
 else{assert.equal(map.table,undefined);assert.deepEqual(map.view.center,[body.chart.content.layout.map.center.lon??0,body.chart.content.layout.map.center.lat??0]);assert.equal(map.view.zoom,body.chart.content.layout.map.zoom);}
 assert.throws(()=>shippingInput(body,{shippingWidgetId:id===port?choke:port}),/expected Plotly shipping figure/);
 assert.throws(()=>shippingInput({chart:{}},def),/expected Plotly shipping figure/);
 assert.throws(()=>shippingInput(body,{shippingWidgetId:"other"}),/Unknown IMF shipping widget ID/);
 report.push({file,sha256:hash,originalResultRows:body.results.length,features:points.length,first:{label,lat:points[0].lat,lon:points[0].lon,value},view:map.view,ranked:map.table?.rows.slice(0,2).map(r=>r.slice(0,2))});
}
console.log(JSON.stringify({status:"PASS",forms:["chart.content","complete OpenBB response","normalized with no ID"],captures:report},null,2));
