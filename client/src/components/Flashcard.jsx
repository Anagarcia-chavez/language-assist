import { useState } from 'react';

function Flashcard({ card }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped(!flipped)}
      style={{
        border: '1px solid #ccc',
        borderRadius: '12px',
        padding: '40px',
        width: '300px',
        textAlign: 'center',
        fontSize: '24px',
        cursor: 'pointer',
        userSelect: 'none'
      }}
    >
      {flipped ? (
        <div>
          <div>{card.pinyin}</div>
          <div style={{ fontSize: '18px', color: '#666' }}>{card.english}</div>
        </div>
      ) : (
        <div>{card.hanzi}</div>
      )}
    </div>
  );
}

export default Flashcard;