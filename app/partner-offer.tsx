'use client';

import {ArrowUpRight, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {sponsor} from './sponsor';

const linkProps = {target: '_blank', rel: 'sponsored noopener noreferrer'};

export function PartnerOffer() {
  return (
    <aside className="partner-offer partner-compact" aria-label="Sponsored by Clash Casino">
      <div className="partner-copy">
        <div className="partner-intro">
          <img src="/art/sponsor-chips.svg" width="84" height="54" alt=""/>
          <div>
            <p className="partner-label">Sponsored by Clash Casino <span>18+</span></p>
            <strong>{sponsor.headline}</strong>
          </div>
        </div>
        <p>{sponsor.details} {sponsor.eligibility}</p>
      </div>
      <div className="partner-actions">
        <a href={sponsor.terms} {...linkProps}>Read the terms</a>
        <a className="partner-visit" href={sponsor.url} {...linkProps}>
          Visit Clash Casino <ArrowUpRight size={16} aria-hidden="true"/>
        </a>
      </div>
    </aside>
  );
}

export function SponsorBar() {
  const [dismissed, setDismissed] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element || dismissed) return;
    const root = document.documentElement;
    const resize = () => root.style.setProperty('--sponsor-height', element.offsetHeight + 'px');
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);

    // Ignore small reversals and rubber-band scrolling at the ends of the page.
    const scrollTop = () => Math.max(0, Math.min(window.scrollY, root.scrollHeight - window.innerHeight));
    let anchor = scrollTop();
    let hidden = false;
    function onScroll() {
      const y = scrollTop();
      anchor = hidden ? Math.max(anchor, y) : Math.min(anchor, y);
      if (Math.abs(y - anchor) < 12 && !(hidden && y === 0)) return;
      hidden = y > anchor;
      anchor = y;
      setHiddenOnScroll(hidden);
    }

    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
      root.style.removeProperty('--sponsor-height');
    };
  }, [dismissed]);

  if (dismissed) return null;
  return (
    <aside ref={bar} className="sponsor-bar" inert={hiddenOnScroll} aria-label="Sponsored offer from Clash Casino">
      <div className="sponsor-inner" data-nosnippet="">
        <div className="sponsor-brand">
          <img src="/art/sponsor-chips.svg" width="118" height="76" alt=""/>
          <div className="sponsor-identity">
            <span>Sponsored <b>18+</b></span>
            <strong>Clash Casino</strong>
          </div>
        </div>
        <div className="sponsor-message">
          <strong className="sponsor-headline"><em>{sponsor.rate}</em>{' '}<span>welcome bonus</span>{' '}<b>up to {sponsor.cap}</b></strong>
          <span>{sponsor.summary}</span>
        </div>
        <a className="sponsor-terms" href={sponsor.terms} {...linkProps} aria-label="Clash Casino offer terms and eligibility">Terms</a>
        <a className="sponsor-action" href={sponsor.url} {...linkProps} aria-label="Visit Clash Casino (opens in a new tab)">
          <span>Visit<span> Clash Casino</span></span><ArrowUpRight size={18} aria-hidden="true"/>
        </a>
        <button className="sponsor-close" type="button" aria-label="Dismiss sponsored offer" onClick={() => setDismissed(true)}>
          <X size={18} aria-hidden="true"/>
        </button>
      </div>
    </aside>
  );
}
