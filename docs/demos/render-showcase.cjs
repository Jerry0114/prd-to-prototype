// Optional authoring dependency: sharp. Not required to run either demo.
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const dir=__dirname;
let svg=fs.readFileSync(path.join(dir,'showcase-layout.svg'),'utf8');
svg=svg.replace(/href="([^"]+\.png)"/g,(_,name)=>`href="data:image/png;base64,${fs.readFileSync(path.join(dir,name)).toString('base64')}"`);
sharp(Buffer.from(svg)).png().toFile(path.join(dir,'showcase.png')).then(()=>console.log('Rendered docs/demos/showcase.png')).catch(e=>{console.error(e);process.exitCode=1;});
