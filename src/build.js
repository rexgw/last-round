const fs=require('fs');let h=fs.readFileSync('src.html','utf8');const r=f=>fs.readFileSync(f,'utf8').replace(/<\/script/gi,'<\\/script').replace(/^\/\/# sourceMappingURL.*$/gm,'');
const m={'/*LIB_MQTT*/':'node_modules/mqtt/dist/mqtt.min.js','/*LIB_QR*/':'node_modules/qrcode-generator/dist/qrcode.js','/*CARDS*/':'cards.js','/*ICONS*/':'icons.js','/*EMOJI*/':'emoji.js','/*MINICARDS*/':'mini_cards.js'};
for(const k in m)h=h.replace(k,()=>r(m[k]));fs.mkdirSync('out',{recursive:true});fs.writeFileSync('out/index.html',h);console.log(h.length)
