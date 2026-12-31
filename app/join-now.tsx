'use client';
import {useEffect, useState} from 'react';
import {usePathname} from 'next/navigation';
import {ArrowUpRight, X} from 'lucide-react';

const openEvent = 'juwa3x-join-now';
const clashUrl = 'https://clashcasino.us';

export function openJoinNow() {
  window.dispatchEvent(new Event(openEvent));
}

export function JoinNowButton({className, iconSize = 17}: {className: string; iconSize?: number}) {
  return (
    <button className={className} type="button" onClick={openJoinNow}>
      Join now <ArrowUpRight size={iconSize}/>
    </button>
  );
}

export function JoinNowPopup() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function show() { setOpen(true); }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener(openEvent, show);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(openEvent, show);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="join-overlay" onClick={() => setOpen(false)}>
      <div className="join-dialog" role="dialog" aria-modal="true" aria-labelledby="join-title" onClick={event => event.stopPropagation()}>
        <button className="join-close" type="button" aria-label="Close join options" onClick={() => setOpen(false)}><X size={18}/></button>
        <p className="eyebrow">JUWA3X</p>
        <h2 id="join-title">Choose where to go</h2>
        <p className="join-lead">Guides stay on juwa3x.com. Clash Casino is a sponsored partner with a 100% first deposit match.</p>
        <div className="join-options">
          <a className="join-option" href="/journal/juwa777-download-guide">
            <strong>Download Juwa 777</strong>
            <span>Android APK and iPhone install steps</span>
          </a>
          <a className="join-option" href="/journal/juwa777-login">
            <strong>Juwa 777 login</strong>
            <span>Player sign-in help on juwa3x.com</span>
          </a>
          <a className="join-option join-partner" href={clashUrl} target="_blank" rel="sponsored noreferrer">
            <span className="join-sponsored">Sponsored</span>
            <strong>100% first deposit match</strong>
            <span>New players on Clash Casino. Confirm terms on clashcasino.us.</span>
            <span className="join-partner-cta">Play on Clash Casino <ArrowUpRight size={16}/></span>
          </a>
        </div>
      </div>
    </div>
  );
}
