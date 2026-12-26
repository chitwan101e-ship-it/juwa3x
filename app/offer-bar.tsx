'use client';
import {useEffect, useState} from 'react';
import {X} from 'lucide-react';

const claimUrl = 'https://clashcasino.xyz';
const storageKey = 'juwa3x-offer-ends';
const offerMs = (2 * 60 + 15) * 60 * 1000;
const covers = [
  'super-stars',
  'king-kong-s-rampage',
  'cherry-valentine',
  'wild-royale-gold',
  'epic-vault',
  'wild-west',
  '777-jackpot-inferno',
  'cash-cow',
  'fortune-lion',
  'big-bass-bonzana',
  'hex-gems',
  '45-president',
  'epic-summer',
  'rainbow-riches',
  'diamond-riches',
  'happy-fishing',
  '7-burning-hot',
  'buffalo-keno',
  'deep-sea-predator',
  'mega-money-machine',
];

function pad(value: number) {
  return String(value).padStart(2, '0');
}

function formatLeft(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function offerDeadline() {
  try {
    const saved = Number(sessionStorage.getItem(storageKey));
    if (saved > Date.now()) return saved;
    const next = Date.now() + offerMs;
    sessionStorage.setItem(storageKey, String(next));
    return next;
  } catch {
    return Date.now() + offerMs;
  }
}

export default function OfferBar() {
  const [open, setOpen] = useState(true);
  const [left, setLeft] = useState(offerMs);

  useEffect(() => {
    const ends = offerDeadline();
    function tick() {
      setLeft(Math.max(0, ends - Date.now()));
    }
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('has-offer-bar', open);
    return () => document.body.classList.remove('has-offer-bar');
  }, [open]);

  if (!open) return null;
  const loop = [...covers, ...covers];
  return (
    <div className="offer-bar" role="region" aria-label="100% Sign Up bonus offer">
      <div className="offer-bar-inner">
        <div className="offer-marquee-wrap" aria-hidden="true">
          <div className="offer-marquee">
            {loop.map((cover, index) => (
              <img key={cover + index} src={'/art/' + cover + '.png'} alt=""/>
            ))}
          </div>
        </div>
        <a className="offer-bar-link" href={claimUrl} target="_blank" rel="sponsored noreferrer">
          <div className="offer-copy">
            <div className="offer-kicker"><span className="offer-ad">AD</span> Limited Time Offer</div>
            <div className="offer-line"><span>100%</span> Sign Up bonus. Claim it now.</div>
            <div className="offer-timer">Ends in <span className="offer-clock">{formatLeft(left)}</span></div>
          </div>
          <span className="offer-claim">Claim Now</span>
        </a>
        <button className="offer-close" type="button" aria-label="Close offer" onClick={() => setOpen(false)}><X size={14}/></button>
      </div>
    </div>
  );
}
