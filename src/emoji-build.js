// Emoji art: Google Noto Emoji (Apache 2.0), used wherever the device has no Apple emoji of its own
const fs=require('fs'),n=require('@iconify-json/noto'),{getIconData}=(()=>{try{return require('@iconify/utils')}catch{return{}}})();
const src=fs.readFileSync('src.html','utf8'),tok=src.match(/const TOKENS='([^']+)'/)[1].split(' ');
const o={},miss=[];const get=k=>{const i=n.icons.icons[k];if(i)return i;const a=n.icons.aliases?.[k];return a&&get(a.parent)};
for(const t of new Set([...tok,'✊','✋','✌️','🎲','💣'])){const cp=[...t].map(c=>c.codePointAt(0).toString(16)),name=n.chars[cp.join('-')]||n.chars[cp.filter(c=>c!=='fe0f').join('-')]||n.chars[cp.filter(c=>c!=='fe0f').join('-')+'-fe0f'],i=name&&get(name);
 if(!i){miss.push(t);continue}o[t]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i.width||n.icons.width||128} ${i.height||n.icons.height||128}">${i.body}</svg>`}
console.log('missing',miss,'have',Object.keys(o).length);fs.writeFileSync('emoji.js','/* Noto Emoji by Google, Apache 2.0 */\nconst EMOJI='+JSON.stringify(o).replace(/<\//g,'<\\/').replace(/","/g,'",\n"')+';\n');
