'use client';
import {useEffect, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';

const clashUrl = 'https://clashcasino.us';
const storageKey = 'juwa3x-partner-offer';
const showAfter = 220;
const scrollDelta = 10;

export function PartnerOffer() {
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey) === 'closed') {
        setDismissed(true);
        return;
      }
    } catch {}

    setReady(true);
    let lastY = window.scrollY;
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) < scrollDelta) return;
      lastY = y;
      if (y < showAfter) {
        setVisible(false);
        return;
      }
      setVisible(delta > 0);
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function dismiss() {
    setDismissed(true);
    setVisible(false);
    try { sessionStorage.setItem(storageKey, 'closed'); } catch {}
  }

  if (!ready || dismissed) return null;

  return (
    <aside
      className={'partner-offer' + (visible ? ' is-visible' : '')}
      aria-label="Sponsored Clash Casino offer"
      aria-hidden={!visible}
    >
      <div className="partner-offer-card">
        <button className="partner-offer-close" type="button" aria-label="Dismiss sponsored offer" tabIndex={visible ? 0 : -1} onClick={dismiss}><X size={16}/></button>
        <p className="partner-offer-kicker">Sponsored partner</p>
        <div className="partner-offer-copy">
          <p className="partner-offer-match"><span>100%</span> first deposit match</p>
          <p>Clash Casino is a separate play site. JUWA3X does not run the bonus. Read the current terms on clashcasino.us before you join. 18+.</p>
        </div>
        <a className="button partner-offer-cta" href={clashUrl} target="_blank" rel="sponsored noreferrer" tabIndex={visible ? 0 : -1}>
          See the Clash offer <ArrowUpRight size={17}/>
        </a>
      </div>
    </aside>
  );
}
