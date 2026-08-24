import { useEffect, useState } from 'react';
import Flashcard from './components/Flashcard';

function App() {
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch('/api/vocab/mandarin/hsk1')
    .then(res => res.json())
    .then(setCards);
  }, []);

  if (cards.length === 0) return <p>Loading...</p>;

  const next = () => setIndex((index + 1) % cards.length);
  const prev = () => setIndex((index - 1 + cards.length) % cards.length);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '50px' }}>
      <h1>HSK 1 Flashcards</h1>
      <Flashcard card={cards[index]} />
      <div style={{ marginTop: '20px' }}>
        <button onClick={prev}>Prev</button>
        <span style={{ margin: '0 15px' }}>{index + 1} / {cards.length}</span>
        <button onClick={next}>Next</button>
      </div>
    </div>
  );
}

export default App;