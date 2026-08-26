const fs = require('fs');
const path = require('path');

const raw = fs.readFileSync(path.join(__dirname, '../data/mandarin/complete-hsk.json'));
const data = JSON.parse(raw);

function getMeaning(form) {
  const m = form?.meanings;
  if (!m || m.length === 0) return '';
  return typeof m[0] === 'string' ? m[0] : (m[0]?.meaning || m[0]?.m || '');
}

const hsk1 = data
  .filter(entry => entry.level.includes('old-1'))
  .map((entry, i) => ({
    id: i + 1,
    hanzi: entry.simplified,
    pinyin: entry.forms[0]?.transcriptions?.pinyin || '',
    english: getMeaning(entry.forms?.[0])
  }));

fs.writeFileSync(
  path.join(__dirname, '../data/mandarin/hsk1.json'),
  JSON.stringify(hsk1, null, 2)
);

console.log(`Wrote ${hsk1.length} HSK1 words`);