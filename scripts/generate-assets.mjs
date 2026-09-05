import sharp from 'sharp';
import { readFile, writeFile, unlink } from 'node:fs/promises';
const source = 'src/assets/brand/logo.png';
// Preserve the supplied artwork; export appropriately sized web assets.
await sharp(source).resize(300,300).webp({quality:85}).toFile('public/brand-logo.webp');
const mark = await sharp(source).extract({left:220,top:400,width:810,height:445}).resize(144,80,{fit:'contain',background:'#f8faff'}).png().toBuffer();
await sharp({create:{width:180,height:180,channels:4,background:'#f8faff'}}).composite([{input:mark,left:18,top:50}]).png().toFile('public/apple-touch-icon.png');
await sharp('public/apple-touch-icon.png').resize(48,48).png().toFile('public/favicon.png');
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#f8faff"/><text x="250" y="130" font-family="Arial" font-size="32" fill="#192745">Flow Motion</text><text x="80" y="290" font-family="Arial" font-size="70" fill="#192745">A little more ease.</text><text x="80" y="380" font-family="Arial" font-size="70" fill="#445fd2">A little more flow.</text><text x="80" y="485" font-family="Arial" font-size="28" fill="#53617a">Thoughtful Android apps, made with care.</text><text x="80" y="564" font-family="Arial" font-size="22" fill="#53617a">flowmotionapps.com</text></svg>`;
await sharp(Buffer.from(card)).composite([{input:mark,left:80,top:76}]).png().toFile('public/social-card.png');
await unlink('public/favicon.svg').catch(error=>{if(error.code!=='ENOENT')throw error;});
