'use client';

import {useState, type ReactNode} from 'react';

export function GuideList({items}: {items: {topic: string; card: ReactNode}[]}) {
  const [selected, setSelected] = useState('All guides');
  const topics = ['All guides', ...new Set(items.map(item => item.topic))];
  const matches = selected === 'All guides' ? items : items.filter(item => item.topic === selected);
  return (
    <>
      <div className="guide-filter">
        <div className="filters" role="group" aria-label="Filter guides">
          {topics.map(topic => (
            <button type="button" key={topic} aria-pressed={topic===selected}
                    className={topic===selected?'selected':''} onClick={() => setSelected(topic)}>
              {topic}
            </button>
          ))}
        </div>
        <span aria-live="polite">{matches.length} {matches.length===1?'guide':'guides'}</span>
      </div>
      <div className="stories">{matches.map(item => item.card)}</div>
    </>
  );
}
