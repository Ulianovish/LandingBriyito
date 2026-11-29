// Genera la imagen con la que el sitio se ve al compartirlo en WhatsApp o Facebook.
// Se corre a mano cuando cambie la foto: bun scripts/generar-og.ts
import sharp from 'sharp';

const ORIGEN = 'src/assets/briyito-escritorio.webp';
const DESTINO = 'public/og-image.jpg';
const ANCHO = 1200;
const ALTO = 630;
const CIRUELA = { r: 0x14, g: 0x0f, b: 0x1c };

const foto = await sharp(ORIGEN)
  .resize({ width: Math.round(ANCHO * 0.62), height: ALTO, fit: 'cover', position: 'top' })
  .toBuffer();

const velo = Buffer.from(
  `<svg width="${ANCHO}" height="${ALTO}" xmlns="http://www.w3.org/2000/svg">
     <defs>
       <linearGradient id="v" x1="0" y1="0" x2="1" y2="0">
         <stop offset="0.38" stop-color="#140F1C" stop-opacity="1"/>
         <stop offset="0.68" stop-color="#140F1C" stop-opacity="0.35"/>
         <stop offset="1" stop-color="#140F1C" stop-opacity="0"/>
       </linearGradient>
     </defs>
     <rect width="${ANCHO}" height="${ALTO}" fill="url(#v)"/>
     <rect y="${ALTO - 6}" width="${ANCHO}" height="6" fill="#E5B45F"/>
   </svg>`
);

await sharp({
  create: { width: ANCHO, height: ALTO, channels: 3, background: CIRUELA }
})
  .composite([
    { input: foto, left: ANCHO - Math.round(ANCHO * 0.62), top: 0 },
    { input: velo, left: 0, top: 0 }
  ])
  .jpeg({ quality: 86 })
  .toFile(DESTINO);

const { width, height } = await sharp(DESTINO).metadata();
console.log(`${DESTINO} listo: ${width}x${height}`);
