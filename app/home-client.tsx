'use client';
import Link from 'next/link';
import {useState,useSyncExternalStore} from 'react';
import {ArrowUpRight,ArrowRight,Pause,Play,RotateCw,BookOpen,Diamond,X} from 'lucide-react';
import dynamic from 'next/dynamic';
const ArcadeScene=dynamic(()=>import('./scene'),{ssr:false,loading:()=> <div className="three-scene scene-loading" aria-hidden="true"><div className="scene-fallback"><img src="/art/arcade-portal.webp" alt=""/></div></div>});
import {articles} from './stories';
import {BlogSlider} from './blog-slider';
import {collection,coverHref,galleryFilters} from './games';
import {JoinNowButton} from './join-now';
type SpinKind='jackpot'|'pair'|'dice'|'spark';
const spinShow:Record<SpinKind,{mark:string;title:string}>={
 jackpot:{mark:'7  7  7',title:'Jackpot'},
 pair:{mark:'★  ★',title:'Pair'},
 dice:{mark:'1  ·  6',title:'Lucky roll'},
 spark:{mark:'7  7',title:'So close'},
};
function pickSpin():SpinKind{const n=Math.random();if(n<.14)return 'jackpot';if(n<.46)return 'pair';if(n<.74)return 'dice';return 'spark'}
const motionQuery = '(prefers-reduced-motion: reduce)';
function subscribeMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}
function prefersMotion() { return !window.matchMedia(motionQuery).matches; }

export default function Home(){
 const systemMotion = useSyncExternalStore(subscribeMotion, prefersMotion, () => false);
 const [motionChoice,setMotion] = useState<boolean | undefined>(undefined);
 const motion = motionChoice ?? systemMotion;
 const [roll,setRoll]=useState(0),[category,setCategory]=useState('All stories'),[gameCategory,setGameCategory]=useState('All artwork'),[celebrate,setCelebrate]=useState(false),[spinning,setSpinning]=useState(false),[expanded,setExpanded]=useState(false),[outcome,setOutcome]=useState<SpinKind>('spark');
 const shown=articles.filter(a=>category==='All stories'||a.category===category),games=collection.filter(g=>gameCategory==='All artwork'||g[2]===gameCategory);
 return <div className="casino-site">
 <main>
 <section id="home" className="hero wrap"><div className="hero-copy"><p className="eyebrow">✦ INDEPENDENT PLAYER GUIDES</p><h1>JUWA3X<br/><em>Juwa 777 guides</em></h1><p className="hero-kicker">Download, login, and games.</p><p className="intro">JUWA3X is an independent guide to Juwa 777. Get help setting up the app on Android or iPhone, signing in, and finding games in the lobby.</p><div className="hero-actions"><Link prefetch={false} className="button" href="/journal/juwa777-download-guide"><BookOpen size={18}/> Download guide</Link><JoinNowButton className="secondary-button" iconSize={19}/></div><nav className="guide-links" aria-label="Juwa 777 guides"><Link prefetch={false} href="/journal/juwa777-login">Player login help</Link><Link prefetch={false} href="/journal/juwa777-app-troubleshooting">App fixes</Link><Link prefetch={false} href="/games">Juwa games</Link><Link prefetch={false} href="/journal/juwa-slots">Juwa slots</Link><Link prefetch={false} href="/journal/juwa-fish-games">Juwa fish games</Link><Link prefetch={false} href="/journal/juwa-keno">Juwa keno</Link><Link prefetch={false} href="/journal/juwa-2-vs-juwa-777">Juwa 2.0</Link><Link prefetch={false} href="/faq">Juwa777 FAQ</Link></nav><div className="hero-index"><span>JUWA777 SLOTS</span><b>✦</b><span>FISH GAMES</span><b>✦</b><span>KENO</span></div></div><div className={'hero-stage'+(spinning?' is-rolling':'')+(celebrate?' is-'+outcome:'')}><div className="stage-label"><span>THE JUWA3X MACHINE</span><span>3D SHOWCASE</span></div><ArcadeScene active={motion} roll={roll} outcome={outcome} onComplete={()=>{setSpinning(false);setCelebrate(true)}}/>{!spinning&&!celebrate&&<div className="spin-hint" aria-hidden="true">✦ Give the reels a whirl ↓</div>}{celebrate&&<div className={'spin-celebration spin-'+outcome} role="status"><button className="dismiss-celebration" aria-label="Dismiss celebration" onClick={()=>setCelebrate(false)}><X size={16}/></button><span className="celebration-symbol" aria-hidden="true">{spinShow[outcome].mark}</span><strong>{spinShow[outcome].title}</strong></div>}<div className="stage-controls"><button disabled={spinning} onClick={()=>{setOutcome(pickSpin());setCelebrate(false);setSpinning(true);setMotion(true);setRoll(n=>n+1)}}><RotateCw size={16}/> {spinning?'Reels rolling…':'Roll the machine'}</button><button onClick={()=>setMotion(!motion)} aria-label={motion?'Pause animations':'Resume animations'}>{motion?<Pause size={17}/>:<Play size={17}/>}</button></div></div></section>
 <section className="category-banners wrap" aria-label="Explore game categories">{[['slots-category','JUWA777 SLOTS','A classic, reimagined.','Slots','Juwa777 slots category banner'],['fish-category','JUWA777 FISH GAMES','Dive into another world.','Fish games','Juwa777 fish games category banner'],['keno-category','JUWA777 KENO','Numbers with personality.','Keno','Juwa777 keno category banner']].map(([img,tag,title,c,alt])=><a key={c} href="#collection" onClick={()=>setGameCategory(c)} className={'category-banner category-'+img}><div><span>{tag}</span><h2>{title}</h2><p>Explore {c.toLowerCase()} <ArrowRight size={16}/></p></div><img src={'/art/'+img+'.png'} alt={alt}/></a>)}</section>
 <section className="collection wrap" id="collection"><div className="section-title"><div><p className="eyebrow"><Diamond size={15}/> THE JUWA777 COLLECTION</p><h2>FIND YOUR <em>WORLD.</em></h2></div><p>{collection.length} covers to explore. Search by name or a detail from the picture.</p></div><div className="filters game-filters" aria-label="Filter game artwork">{galleryFilters.map(c=><button key={c} className={gameCategory===c?'selected':''} aria-pressed={gameCategory===c} onClick={()=>{setGameCategory(c);setExpanded(false)}}>{c}</button>)}<span aria-live="polite">{games.length} {games.length===1?'cover':'covers'}</span></div><div className="covers">{(expanded?games:games.slice(0,12)).map(([img,title,c])=><a key={title} data-group={c} href={coverHref(img)}><div className="cover-image"><img loading="lazy" decoding="async" src={'/art/'+img+'.png'} alt={title+' cover'}/><span>Find this cover <ArrowUpRight size={17}/></span></div><div><h3>{title}</h3><ArrowUpRight size={16}/></div><span>{c}</span></a>)}</div>{games.length>12&&<button className="button gallery-more" onClick={()=>setExpanded(!expanded)}>{expanded?"Show fewer covers":"View all "+games.length+" covers"} <ArrowRight size={17}/></button>}</section>
 <section className="character-feature wrap"><div><p className="eyebrow">FIND A JUWA 777 GAME</p><h2>REMEMBER THE FACE?<br/><em>FIND THE TITLE.</em></h2><p>Use the details you remember from a Juwa 777 screenshot. Compare masks, animals and lettering, then look up the matching cover.</p><Link prefetch={false} className="button" href="/journal/color-of-play">Find a game from a picture <ArrowUpRight size={18}/></Link></div><img src="/art/juwa-characters.png" alt="Juwa777 character artwork featuring a grinning jester, a top-hatted character, a purple cat and a dog" loading="lazy"/></section>
 <section className="wrap journal" id="journal"><div className="section-title"><div><p className="eyebrow"><BookOpen size={16}/> JUWA777 GUIDES</p><h2>THE JUWA777 <em>BLOG.</em></h2></div><p>Download, bonuses, troubleshooting, and notes on slots, fish games, and keno.</p></div><div className="filters" aria-label="Filter articles">{['All stories','Getting Started','Game guides','Explainers'].map(c=><button key={c} className={category===c?'selected':''} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}<span aria-live="polite">{shown.length} stories</span></div><BlogSlider articles={shown}/></section>
 <section className="about wrap" id="about"><div><div><p className="eyebrow">ABOUT JUWA3X.COM</p><h2>ALREADY INSTALLED?<br/><em>FIND YOUR NEXT STEP.</em></h2></div><div><p>If the app opens but your account won’t work, check <Link prefetch={false} href="/journal/juwa777-login">player sign-in</Link> and <Link prefetch={false} href="/journal/juwa-2-vs-juwa-777">which version you have</Link>. If a game won’t load, start with <Link prefetch={false} href="/journal/juwa777-app-troubleshooting">troubleshooting</Link>. Clash Casino sponsors JUWA3X and runs its own offers.</p><Link prefetch={false} href="/faq" className="read-link">Read the Juwa777 FAQ <ArrowUpRight size={18}/></Link></div></div></section>
 </main></div>
}


