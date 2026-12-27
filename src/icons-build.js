const fs=require('fs'),D='node_modules/@phosphor-icons/core/assets/fill/';
const tok=[];
const sq='sword game-controller door-open footprints mask-happy cooking-pot users-three pizza gavel couch toilet microphone-stage arrows-split scales sun-horizon question drop armchair speaker-high hand-tap washing-machine bowl-food taxi disco-ball target coat-hanger'.split(' ');
const o={},miss=[];for(const n of new Set([...tok,...sq])){const f=D+n+'-fill.svg';if(!fs.existsSync(f)){miss.push(n);continue}o[n]=[...fs.readFileSync(f,'utf8').matchAll(/<path d="([^"]+)"/g)].map(m=>m[1]).join('')}
console.log('missing',miss,'tokens',tok.filter(n=>o[n]).length);
fs.writeFileSync('icons.js','/* Icons from Phosphor (phosphoricons.com), MIT licence */\nconst ICON='+JSON.stringify(o,null,0).replace(/","/g,'",\n"')+';\n');
