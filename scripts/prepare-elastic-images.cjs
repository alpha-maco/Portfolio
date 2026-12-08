// Rebuild lossless PNGs from the four embedded RGB image streams in the supplied PDF.
// The source PDF is not included in the deployment. Its two soft masks are fully opaque.
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const root = path.join(__dirname,'..');
const images=[{"file":"apache-dashboard","w":1907,"h":929,"pixelSha":"103b0ec7cfd84d06c646ee5be0cef8ca6bbb2470"},{"file":"process-relationship","w":828,"h":461,"pixelSha":"06924e3653eed89bf27056dfe16ec654de0a14cb"},{"file":"sysmon-monitoring-dashboard","w":828,"h":846,"pixelSha":"d60c8330da8f3f845dc60f9b9eaa7454ee3d04dc"},{"file":"security-event-analysis-dashboard","w":1371,"h":645,"pixelSha":"a7c344d72d8455391317997f371bf2df8ff56f17"}];
const out=path.join(root,'public','images','elastic');
fs.mkdirSync(out,{recursive:true});
const table=new Uint32Array(256);
for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);table[i]=c>>>0;}
function chunk(type,data){const t=Buffer.from(type,'ascii');let c=0xffffffff;for(const byte of t)c=table[(c^byte)&255]^(c>>>8);for(const byte of data)c=table[(c^byte)&255]^(c>>>8);const len=Buffer.alloc(4);len.writeUInt32BE(data.length);const crc=Buffer.alloc(4);crc.writeUInt32BE((c^0xffffffff)>>>0);return Buffer.concat([len,t,data,crc]);}
for(const image of images){
 const compressed=fs.readFileSync(path.join(root,'assets','elastic',image.file+'.rgb.zlib'));
 const rgb=zlib.inflateSync(compressed);
 if(rgb.length!==image.w*image.h*3||crypto.createHash('sha1').update(rgb).digest('hex')!==image.pixelSha)throw new Error('Original pixel verification failed: '+image.file);
 const stride=image.w*3;
 const scan=Buffer.alloc((stride+1)*image.h);
 for(let y=0;y<image.h;y++){const dst=y*(stride+1);const src=y*stride;scan[dst]=1;for(let x=0;x<stride;x++)scan[dst+1+x]=(rgb[src+x]-(x>=3?rgb[src+x-3]:0))&255;}
 const header=Buffer.alloc(13);header.writeUInt32BE(image.w,0);header.writeUInt32BE(image.h,4);header[8]=8;header[9]=2;
 const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(scan,{level:9})),chunk('IEND',Buffer.alloc(0))]);
 fs.writeFileSync(path.join(out,image.file+'.png'),png);
 console.log('Verified original image pixels:',image.file,image.w+'x'+image.h,png.length+' bytes');
}