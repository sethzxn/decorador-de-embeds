import {stripTypeScriptTypes as s} from 'node:module';import fs from 'fs';
const m=s(fs.readFileSync(new URL('../decorador.ts',import.meta.url),'utf8')).replace(/^export /gm,'').split('\n').map(l=>l.trimEnd()).filter(l=>l).join('\n');
fs.writeFileSync(new URL('../index.html',import.meta.url),fs.readFileSync(new URL('pagina.html',import.meta.url),'utf8').replace('/*MOTOR*/',()=>m));
