// Gera src/data/circuitImages.ts a partir das imagens em assets/circuits/.
// Uso: node scripts/generate-circuits.js
//
// Nomes de arquivo esperados (extensões: png, jpg, jpeg, webp):
//   bahrein, arabia-saudita, australia, japao, china, miami, canada, monaco,
//   portugal, gra-bretanha, austria, belgica, hungria, italia, espanha,
//   azerbaijao, turquia, singapura, estados-unidos, mexico, brasil,
//   las-vegas, catar, abu-dhabi
// Opcional: <slug>-line.png (traçado branco com fundo transparente).
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'assets', 'circuits');
const out = path.join(root, 'src', 'data', 'circuitImages.ts');

const all = fs
  .readdirSync(dir)
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  .sort();
// <slug>.png = mapa colorido · <slug>-line.png = traçado branco (estilo site da F1)
const files = all.filter((f) => !/-line\./i.test(f));
const lineFiles = all.filter((f) => /-line\./i.test(f));

const toEntries = (list, strip) =>
  list.map((f) => {
    const slug = path.basename(f, path.extname(f)).toLowerCase().replace(strip, '');
    return `  '${slug}': require('../../assets/circuits/${f}'),`;
  });
const entries = toEntries(files, /$^/);
const lineEntries = toEntries(lineFiles, /-line$/);

const content = `// ARQUIVO GERADO por scripts/generate-circuits.js — não edite à mão.
// Para adicionar um circuito: salve a imagem em assets/circuits/<slug>.png e rode:
//   node scripts/generate-circuits.js
import { ImageSourcePropType } from 'react-native';

export const CIRCUIT_IMAGES: Record<string, ImageSourcePropType> = {
${entries.join('\n')}
};

export const CIRCUIT_LINES: Record<string, ImageSourcePropType> = {
${lineEntries.join('\n')}
};
`;

fs.writeFileSync(out, content);
console.log(`${files.length} mapa(s) e ${lineFiles.length} traçado(s) registrado(s):`);
files.forEach((f) => console.log(' -', f));
