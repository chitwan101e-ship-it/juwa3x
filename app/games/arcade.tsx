'use client';
import {useState,useRef,useEffect} from 'react';
import {RotateCw,Diamond,Dices,Layers,ArrowUpRight,Search} from 'lucide-react';
import {collection,galleryFilters} from '../games';
const symbols=['7','★','♦','♣','♥','♠'];
const names=['seven','star','diamond','club','heart','spade'];
function useRound(){const timer=useRef<ReturnType<typeof setTimeout>|null>(null);const lock=useRef(false);const[busy,setBusy]=useState(false);useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);return {busy,run:(fn:()=>void)=>{if(lock.current)return;lock.current=true;setBusy(true);timer.current=setTimeout(()=>{fn();lock.current=false;setBusy(false)},850)}}}
function Score({value,label='SESSION SCORE'}:{value:number;label?:string}){return <div className="arcade-score"><span>{label}</span><strong>{value.toLocaleString()} <small>pts</small></strong></div>}
function Reels(){const[faces,setFaces]=useState([0,2,1]),[score,setScore]=useState(0),[spins,setSpins]=useState(0),[message,setMessage]=useState('Ready when you are. Give the reels a spin.');const {busy,run}=useRound();return <><div className="game-heading"><div><p className="eyebrow">01 / THE REEL ROOM</p><h2>Neon <em>Sevens.</em></h2><p>Three reels. Six symbols. A little neon magic.</p></div><Score value={score}/></div><div className={'reel-cabinet '+(busy?'is-spinning':'')} aria-label="Three reel display"><div className="cabinet-marquee">✦ JUWA3X ORIGINAL ✦</div><div className="mini-reels">{faces.map((n,i)=><div className="mini-reel" key={i}><span aria-label={names[n]}>{symbols[n]}</span></div>)}</div><div className="cabinet-bottom">JUST FOR THE JOY OF THE SPIN</div></div><div className="game-result" role="status">{busy?'The reels are rolling…':message}</div><div className="game-actions"><button className="button" disabled={busy} onClick={()=>run(()=>{const next=faces.map(()=>Math.floor(Math.random()*6));const unique=new Set(next).size;const points=unique===1?50:unique===2?10:1;setFaces(next);setScore(s=>s+points);setSpins(s=>s+1);setMessage(unique===1?'Three of a kind! +50 just-for-fun points.':unique===2?'A matching pair! +10 just-for-fun points.':'A fresh mix. +1 just-for-fun point.')})}><RotateCw size={18}/>{busy?'Spinning…':'Spin for fun'}</button><button className="quiet-button" disabled={busy} onClick={()=>{setScore(0);setSpins(0);setFaces([0,2,1]);setMessage('New session. Ready for a spin.')}}>Reset score</button><span>{spins} spins</span></div><details className="game-rules"><summary>How to play & scoring</summary><p>Press Spin for fun. Each reel selects one of six equally likely symbols. Three matching symbols add 50 points; a pair adds 10; any other result adds 1. Spins cost nothing. These session points have no monetary value, cannot be bought or redeemed, and reset when you leave this game. This is an original JUWA3X mini-game, not a Juwa777 game simulation.</p></details></>}
const diceFaces=['⚀','⚁','⚂','⚃','⚄','⚅'];
function Dice(){const[faces,setFaces]=useState([2,5]),[score,setScore]=useState(0),[round,setRound]=useState(0),[message,setMessage]=useState('Your challenge: ten rolls. How many points will you collect?');const{busy,run}=useRound();return <><div className="game-heading"><div><p className="eyebrow">02 / THE DICE TABLE</p><h2>Lucky <em>Sum.</em></h2><p>A ten-roll challenge on the emerald table.</p></div><Score value={score}/></div><div className={'dice-table '+(busy?'is-rolling':'')}><span className="table-lettering">JUWA3X · JUST FOR FUN</span><div className="dice-pair">{faces.map((n,i)=><span key={i} role="img" aria-label={'Die '+(i+1)+': '+n}>{diceFaces[n-1]}</span>)}</div><div className="roll-counter">ROLL {round} / 10</div></div><div className="game-result" role="status">{busy?'Dice in the air…':message}</div><div className="game-actions"><button className="button" disabled={busy||round===10} onClick={()=>run(()=>{const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6),points=a===b?20:a+b===7?15:a+b;setFaces([a,b]);setScore(s=>s+points);setRound(r=>r+1);setMessage((a===b?'Doubles!':a+b===7?'Lucky seven!':'You rolled '+(a+b)+'.')+' +'+points+' points.'+(round===9?' Challenge complete! Start a new round whenever you like.':''))})}><Dices size={18}/>{busy?'Rolling…':round===10?'Challenge complete':'Roll the dice'}</button><button className="quiet-button" disabled={busy} onClick={()=>{setRound(0);setScore(0);setFaces([2,5]);setMessage('Fresh table. Ten rolls, all for fun.')}}>New challenge</button></div><details className="game-rules"><summary>How to play & scoring</summary><p>Roll two six-sided dice up to ten times. Doubles earn 20 points, a total of seven earns 15, and other totals earn that many points. Each die is selected randomly. Nothing is staked, lost, paid out or redeemable. Starting a new challenge resets your session score.</p></details></>}
function shuffled(){const values=[0,1,2,3,4,5,0,1,2,3,4,5];for(let i=values.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[values[i],values[j]]=[values[j],values[i]]}return values}
function Memory(){const[deck,setDeck]=useState(shuffled),[chosen,setChosen]=useState<number[]>([]),[matched,setMatched]=useState<number[]>([]),[moves,setMoves]=useState(0);const timer=useRef<ReturnType<typeof setTimeout>|null>(null);useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);function flip(i:number){if(chosen.length===2||chosen.includes(i)||matched.includes(deck[i]))return;const next=[...chosen,i];setChosen(next);if(next.length===2){setMoves(m=>m+1);if(deck[next[0]]===deck[i]){setMatched(m=>[...m,deck[i]]);setChosen([])}else{timer.current=setTimeout(()=>setChosen([]),950)}}}return <><div className="game-heading"><div><p className="eyebrow">03 / THE CARD LOUNGE</p><h2>Midnight <em>Pairs.</em></h2><p>Trust your memory. Find all six pairs.</p></div><Score value={matched.length*10}/></div><div className="memory-table">{deck.map((n,i)=>{const revealed=chosen.includes(i)||matched.includes(n);return <button className={'memory-card '+(revealed?'revealed ':'')+(matched.includes(n)?'matched':'')} key={i} disabled={revealed||chosen.length===2} aria-label={'Card '+(i+1)+(revealed?': '+names[n]+(matched.includes(n)?', matched':''):': face down')} onClick={()=>flip(i)}><span>{revealed?symbols[n]:'✦'}</span></button>})}</div><div className="game-result" role="status">{matched.length===6?'All six pairs found in '+moves+' moves. Beautifully remembered!':matched.length+' of 6 pairs found · '+moves+' moves'}</div><div className="game-actions"><button className="button" onClick={()=>{if(timer.current)clearTimeout(timer.current);setDeck(shuffled());setChosen([]);setMatched([]);setMoves(0)}}><Layers size={18}/>Shuffle a new deck</button></div><details className="game-rules"><summary>How to play & scoring</summary><p>Reveal two cards at a time. Matching symbols stay face up and add 10 points. Unmatched cards turn back over. Find all six pairs in as few moves as you can. The maximum score is 60. There is no timer, purchase or redeemable reward. You can play with a keyboard by tabbing to a card and pressing Enter or Space.</p></details></>}
export function MiniArcade(){const[game,setGame]=useState('reels');return <section className="mini-arcade" aria-label="Free mini-games"><div className="game-selector" aria-label="Choose a mini-game">{[['reels','Neon Sevens',Diamond],['dice','Lucky Sum',Dices],['memory','Midnight Pairs',Layers]].map(([id,name,Icon])=>{const Component=Icon as typeof Diamond;return <button key={id as string} aria-pressed={game===id} onClick={()=>setGame(id as string)}><Component size={20}/><span>{name as string}</span></button>})}</div><div className={'play-surface surface-'+game} key={game}>{game==='reels'?<Reels/>:game==='dice'?<Dice/>:<Memory/>}</div><p className="arcade-disclaimer">Just for fun. No real money, purchases, wagers, cash prizes or redeemable rewards. Scores last only for this session. 18+.</p></section>}
function normalize(value: string) {
  return value.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

export function WorldsGallery() {
  const [category, setCategory] = useState('All artwork');
  const [query, setQuery] = useState('');
  const search = normalize(query);
  const words = search.split(' ');
  const games = collection.filter(([slug, title, group, , clue]) => {
    if (category !== 'All artwork' && group !== category) return false;
    const text = normalize([title, slug, clue].join(' '));
    return words.every(word => text.includes(word));
  });

  function reset() {
    setQuery('');
    setCategory('All artwork');
  }

  return (
    <section className="worlds-gallery" id="game-library">
      <h2 className="sr-only">Search the Juwa 777 game gallery</h2>
      <div className="gallery-toolbar">
        <div className="filters" role="group" aria-label="Filter game artwork">
          {galleryFilters.map(c => (
            <button key={c} aria-pressed={category === c} className={category === c ? 'selected' : ''} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <label className="gallery-search">
          <Search size={18} aria-hidden="true"/>
          <input type="search" aria-label="Search game artwork" placeholder="Title or picture detail…" value={query} onChange={e => setQuery(e.target.value)}/>
        </label>
      </div>
      <div className="gallery-count">
        <span aria-live="polite">{games.length} of {collection.length} covers</span>
        {(category !== 'All artwork' || query) && <button onClick={reset}>Show all artwork</button>}
      </div>
      <div className="covers">
        {games.map(([slug, title, group, guide, clue]) => (
          <a key={slug} id={'cover-' + slug} data-group={group} href={'/journal/' + guide}>
            <div className="cover-image">
              <img src={'/art/' + slug + '.png'} alt={title + ' cover'} loading="lazy" decoding="async"/>
            </div>
            <div><h3>{title}</h3><ArrowUpRight size={16} aria-hidden="true"/></div>
            <span className="cover-group">{group}</span>
            <p>{clue}</p>
          </a>
        ))}
      </div>
      {games.length === 0 && <div className="empty-gallery"><h3>No covers found</h3><p>Try part of the title, one color or a different category.</p></div>}
    </section>
  );
}
