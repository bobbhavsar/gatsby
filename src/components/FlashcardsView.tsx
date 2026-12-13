import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Shuffle } from 'lucide-react';
import { flashcards } from '../data/flashcards';
import { FlashcardItem } from '../types';

const CATEGORIES: ('All' | FlashcardItem['category'])[] = [
  'All',
  'Character',
  'Symbol',
  'Color',
  'Quote',
  'Plot & Setting'
];

export const FlashcardsView: React.FC = () => {
  const [category, setCategory] = useState<'All' | FlashcardItem['category']>('All');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<FlashcardItem[] | null>(null);

  const deck = useMemo(() => {
    const base =
      category === 'All'
        ? flashcards
        : flashcards.filter((f) => f.category === category);
    return shuffledOrder
      ? shuffledOrder.filter((f) => category === 'All' || f.category === category)
      : base;
  }, [category, shuffledOrder]);

  const card = deck[index] || deck[0];

  const handleCategory = (cat: 'All' | FlashcardItem['category']) => {
    setCategory(cat);
    setIndex(0);
    setFlipped(false);
  };

  const handleShuffle = () => {
    const copy = [...flashcards];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setShuffledOrder(copy);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div>
      <div className="deco-card" style={{ marginBottom: 20 }}>
        <div className="eyebrow">Rapid Recall Deck</div>
        <h1 className="display-h1" style={{ marginTop: 6 }}>
          Flashcards & Quote Cram
        </h1>
        <p className="lead-text">
          Click any card to flip between prompt and full 11AP answer. Filter by category or
          shuffle for quick pre-test review.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            marginTop: 16,
            alignItems: 'center'
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={category === cat ? 'btn-gold' : 'btn-outline'}
              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              onClick={() => handleCategory(cat)}
            >
              {cat}
            </button>
          ))}
          <button
            className="btn-emerald"
            style={{ padding: '6px 12px', fontSize: '0.8rem', marginLeft: 'auto' }}
            onClick={handleShuffle}
          >
            <Shuffle size={14} /> Shuffle
          </button>
        </div>
      </div>

      {card && (
        <div
          className="flashcard-container"
          onClick={() => setFlipped((f) => !f)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
        >
          <div className="flashcard-inner">
            <span className="badge badge-gold" style={{ marginBottom: 14 }}>
              {card.category} • {index + 1} / {deck.length}
            </span>

            {!flipped ? (
              <>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                    fontWeight: 700,
                    color: 'var(--gold-light)',
                    maxWidth: 640
                  }}
                >
                  {card.front}
                </div>
                {card.hint && (
                  <div
                    style={{
                      marginTop: 12,
                      fontSize: '0.86rem',
                      color: 'var(--ivory-muted)',
                      fontStyle: 'italic'
                    }}
                  >
                    Hint: {card.hint}
                  </div>
                )}
                <div
                  style={{
                    marginTop: 24,
                    fontSize: '0.78rem',
                    color: 'var(--green-light)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  <RotateCw size={13} /> Click card to reveal answer
                </div>
              </>
            ) : (
              <>
                <div
                  style={{
                    fontSize: '1.05rem',
                    color: 'var(--ivory)',
                    maxWidth: 680,
                    lineHeight: 1.65
                  }}
                >
                  {card.back}
                </div>
                <div
                  style={{
                    marginTop: 22,
                    fontSize: '0.78rem',
                    color: 'var(--gold)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  <RotateCw size={13} /> Click card to flip back
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 18
        }}
      >
        <button
          className="btn-outline"
          disabled={index === 0}
          style={{ opacity: index === 0 ? 0.4 : 1 }}
          onClick={() => {
            setIndex((i) => Math.max(0, i - 1));
            setFlipped(false);
          }}
        >
          <ArrowLeft size={16} /> Previous Card
        </button>

        <button
          className="btn-gold"
          disabled={index >= deck.length - 1}
          style={{ opacity: index >= deck.length - 1 ? 0.4 : 1 }}
          onClick={() => {
            setIndex((i) => Math.min(deck.length - 1, i + 1));
            setFlipped(false);
          }}
        >
          Next Card <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};
