import{readFileSync as r,readdirSync as d,mkdirSync as m,writeFileSync as w}from'fs';import{brotliDecompressSync as b}from'zlib'
const e:any=new WebAssembly.Instance(new WebAssembly.Module(b(r(new URL('w',import.meta.url))))).exports,F='URFDLB'
e.init()
for(const i of d('/input')){const o='/output/'+i,c=r('/input/'+i+'/cube.txt','latin1'),a=()=>new Uint8Array(e.memory.buffer,e.io.value,64);let x=a();for(let k=0;k<54;)x[k]=F.indexOf(c[k++]);e.solve();x=a();m(o,{recursive:!0});w(o+'/solution.txt',[...x.subarray(1,1+x[0])].map(v=>F[v/3|0]+['','2',"'"][v%3]).join(' '))}
