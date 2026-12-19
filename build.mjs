import { build } from 'esbuild';
import { cp, mkdir, rm } from 'node:fs/promises';
await rm('dist', {recursive:true,force:true});
await mkdir('dist');
await cp('public','dist',{recursive:true});
await cp('index.html','dist/index.html');
await cp('LICENSE','dist/LICENSE.txt');
await build({entryPoints:['src/main.js'],bundle:true,minify:true,outfile:'dist/game.js',legalComments:'eof'});
