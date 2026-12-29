// Interim text badges for franchise brands. NOT official logos.
// Replace each file with the brand's official logo using the same file name.
import fs from 'node:fs';
const F = 'Georgia,"Times New Roman",serif', S = 'system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
const badge = (bg, fg, accent, mono, line1, line2) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 128" role="img" aria-label="${line1} ${line2}">
<rect width="360" height="128" rx="16" fill="${bg}"/>
<circle cx="64" cy="64" r="40" fill="none" stroke="${accent}" stroke-width="3"/>
<text x="64" y="76" font-family="${F}" font-size="34" font-weight="700" fill="${accent}" text-anchor="middle">${mono}</text>
<text x="124" y="62" font-family="${F}" font-size="26" font-weight="700" fill="${fg}">${line1}</text>
<text x="124" y="90" font-family="${S}" font-size="14" letter-spacing="3" fill="${accent}">${line2}</text>
</svg>
`;
const out = 'public/images/brands';
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(`${out}/m3-logo.svg`, badge('#5a1a1f', '#fff4e0', '#d4a64a', 'M3', 'Mayukha', 'MUGHAL MANDI'));
fs.writeFileSync(`${out}/panther-logo.svg`, badge('#111111', '#ffffff', '#c9a14a', 'P', 'Panther', 'THE RESTRO'));
fs.writeFileSync(`${out}/brewzeen-logo.svg`, badge('#3b2417', '#f6eadb', '#e0b47a', 'B', 'Brewzeen', 'CAFÉ'));
console.log('3 badges written');
