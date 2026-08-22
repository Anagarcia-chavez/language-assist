import { useEffect, useState } from 'react';

function App() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    fetch('/api/vocab/mandarin/hsk1')
    .then(res => res.json())
    .then(setCards);
  }, []);

  return (
    <div>
      <h1>HSK 1 Vocab ({cards.length})</h1>
      <ul>
        {cards.map(c => (
          <li key={c.id}>{c.hanzi} — {c.pinyin} — {c.english}</li>
          ))}
        </ul>
    </div>
  );
}

export default App;