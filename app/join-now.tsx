'use client';
import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {ArrowUpRight, X} from 'lucide-react';
import {PartnerOffer} from './partner-offer';

const openEvent = 'juwa3x-join-now';

export function JoinNowButton({className, iconSize = 17}: {className: string; iconSize?: number}) {
  return (
    <button className={className} type="button" aria-haspopup="dialog" onClick={event => {
      event.currentTarget.focus({preventScroll: true});
      window.dispatchEvent(new Event(openEvent));
    }}>
      Join options <ArrowUpRight size={iconSize} aria-hidden="true"/>
    </button>
  );
}

export function JoinNowPopup() {
  return <JoinDialog key={usePathname()}/>;
}

function JoinDialog() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function show() { setOpen(true); }
    window.addEventListener(openEvent, show);
    return () => window.removeEventListener(openEvent, show);
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  if (!open) return null;
  function close() { ref.current?.close(); }

  return (
    <dialog ref={ref} className="join-dialog" aria-labelledby="join-title" aria-describedby="join-description"
      onClose={() => setOpen(false)} onClick={event => {
        if (event.target === event.currentTarget) close();
      }}>
      <div className="join-content">
        <button className="join-close" type="button" aria-label="Close join options" onClick={close}><X size={18}/></button>
        <p className="eyebrow">JUWA3X</p>
        <h2 id="join-title">Choose where to go</h2>
        <p className="join-lead" id="join-description">The setup and login guides stay on JUWA3X. Sponsor links open in a new tab.</p>
        <div className="join-options">
          <Link prefetch={false} className="join-option" onClick={close} href="/journal/juwa777-download-guide">
            <strong>Juwa 777 download guide</strong>
            <span>Android APK and iPhone setup</span>
          </Link>
          <Link prefetch={false} className="join-option" onClick={close} href="/journal/juwa777-login">
            <strong>Juwa 777 login help</strong>
            <span>Find your player account or troubleshoot sign-in</span>
          </Link>
          <PartnerOffer/>
        </div>
      </div>
    </dialog>
  );
}
