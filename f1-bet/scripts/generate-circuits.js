// Gera src/data/circuitImages.ts a partir das imagens em assets/circuits/.
// Uso: node scripts/generate-circuits.js
//
// Nomes de arquivo esperados (extensões: png, jpg, jpeg, webp):
//   bahrein, arabia-saudita, australia, japao, china, miami, canada, monaco,
//   portugal, gra-bretanha, austria, belgica, hungria, italia, espanha,
//   azerbaijao, turquia, singapura, estados-unidos, mexico, brasil,
//   las-vegas, catar, abu-dhabi
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'assets', 'circuits');
const out = path.join(root, 'src', 'data', 'circuitImages.ts');

const files = fs
  .readdirSync(dir)
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  .sort();

const entries = files.map((f) => {
  const slug = path.basename(f, path.extname(f)).toLowerCase();
  return `  '${slug}': require('../../assets/circuits/${f}'),`;
});

const content = `// ARQUIVO GERADO por scripts/generate-circuits.js — não edite à mão.
// Para adicionar um circuito: salve a imagem em assets/circuits/<slug>.png e rode:
//   node scripts/generate-circuits.js
import { ImageSourcePropType } from 'react-native';

export const CIRCUIT_IMAGES: Record<string, ImageSourcePropType> = {
${entries.join('\n')}
};
`;

fs.writeFileSync(out, content);
console.log(`${files.length} circuito(s) registrado(s):`);
files.forEach((f) => console.log(' -', f));
