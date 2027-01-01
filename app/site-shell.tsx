'use client';
import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {Menu,X} from 'lucide-react';
import {JoinNowButton} from './join-now';
export function SiteHeader(){
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  const current = pathname?.replace(/\/$/, '') || '/';
  const activePath = current === '/journal/juwa777-download-guide' || current === '/journal/juwa777-login'
    ? current
    : current.startsWith('/journal/') ? '/blog' : current.startsWith('/games/') ? '/games' : current;

  useEffect(() => {
    const header = headerRef.current;
    const brand = brandRef.current;
    if (!header || !brand) return;
    let last = window.scrollY;
    let intent = 0;
    let compactNow = false;

    function measureShift() {
      const headerRect = header!.getBoundingClientRect();
      const brandRect = brand!.getBoundingClientRect();
      const transform = getComputedStyle(brand!).transform;
      let appliedX = 0;
      if (transform && transform !== 'none') appliedX = new DOMMatrix(transform).m41;
      const brandCenter = brandRect.left + brandRect.width / 2 - appliedX;
      const headerCenter = headerRect.left + headerRect.width / 2;
      return headerCenter - brandCenter;
    }
    function update(next: boolean) {
      if (next === compactNow) return;
      compactNow = next;
      if (next) {
        header!.style.setProperty('--logo-shift', `${measureShift()}px`);
        setOpen(false);
      }
      setCompact(next);
    }
    if (window.scrollY > 80) update(true);
    function onScroll() {
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      if (y < 40) {
        intent = 0;
        update(false);
        return;
      }
      intent += delta;
      if (intent > 28) {
        intent = 0;
        update(true);
      } else if (intent < -28) {
        intent = 0;
        update(false);
      }
    }
    function onResize() {
      if (!compactNow) return;
      header!.style.setProperty('--logo-shift', `${measureShift()}px`);
    }
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <div className={compact ? 'site-top nav-hidden' : 'site-top'}><header className="wrap header" ref={headerRef}><Link prefetch={false} className="brand" href="/" aria-label="JUWA3X home" ref={brandRef}><img src="/art/juwa3x-logo.png" alt="JUWA3X Online" width="1718" height="914"/></Link><nav className={open ? 'open' : ''} aria-label="Main navigation" aria-hidden={compact} inert={compact || undefined}>{[['/','Home'],['/journal/juwa777-download-guide','Download'],['/journal/juwa777-login','Login help'],['/games','Games'],['/blog','Guides'],['/faq','FAQ']].map(([url,label])=><Link prefetch={false} key={url} href={url} aria-current={activePath===url?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</nav><div className="header-actions" aria-hidden={compact} inert={compact || undefined}><JoinNowButton className="button header-link"/><button className="menu" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header></div>;
}
export function SiteFooter(){return <><div className="responsible-banner">⚠️ 18+ Only | For Entertainment Purposes Only | Play Responsibly</div><footer className="wrap"><Link prefetch={false} className="footer-wordmark" href="/">JUWA<span>3X</span></Link><p>Independent Juwa 777 guides by JUWA3X.<br/>Artwork and trademarks belong to their respective owners. Mini-games on juwa3x.com are just for fun, with no real money or redeemable rewards. Clash Casino is a separate sponsored play site.</p><div><Link prefetch={false} href="/journal/what-is-juwa777">What is Juwa</Link><Link prefetch={false} href="/journal/juwa777-download-guide">Download</Link><Link prefetch={false} href="/journal/juwa777-login">Login</Link><Link prefetch={false} href="/games">Juwa games</Link><Link prefetch={false} href="/journal/juwa-slots">Slots</Link><Link prefetch={false} href="/journal/juwa-fish-games">Fish games</Link><Link prefetch={false} href="/journal/juwa-keno">Keno</Link><Link prefetch={false} href="/journal/juwa-2-vs-juwa-777">Juwa 2.0</Link><Link prefetch={false} href="/faq">FAQ</Link><Link prefetch={false} href="/about">About</Link><Link prefetch={false} href="/blog">Blog</Link><Link prefetch={false} href="/contact">Contact</Link><a href="/sitemap.xml">Sitemap</a><Link prefetch={false} href="/#home">Back to top ↑</Link></div></footer></>}


