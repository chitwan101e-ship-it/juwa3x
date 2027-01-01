import Link from 'next/link';
import {MiniArcade,WorldsGallery} from './arcade';
import {pageMeta,origin,jsonLd} from '../seo';
import {collection,coverHref,freshCovers} from '../games';

export const metadata=pageMeta('Juwa Games | Slots, Fish Games & Keno | JUWA3X',`Find a Juwa 777 game by its title or picture. Search ${collection.length} covers, compare slots, fish games and keno, or try the free JUWA3X browser games. 18+.`,'/games','/art/7-burning-hot.png');

export default function JuwaGames(){
  return <main className="wrap worlds-page">
    <div className="worlds-intro">
      <div>
        <p className="eyebrow">JUWA GAMES</p>
        <h1>Juwa <em>games</em></h1>
      </div>
      <p>Find a title among {collection.length} game covers. Try a name or a detail like “blue shark”.<a href="#mini-games">Skip to the JUWA3X mini-games ↓</a></p>
    </div>
    <nav className="guide-links" aria-label="Juwa game categories">
      <Link prefetch={false} href="/journal/juwa-slots">Juwa slots</Link>
      <Link prefetch={false} href="/journal/juwa-fish-games">Juwa fish games</Link>
      <Link prefetch={false} href="/journal/juwa-keno">Juwa keno</Link>
      <Link prefetch={false} href="/journal/juwa-777-games">Slots, fish games, and keno</Link>
    </nav>
    <WorldsGallery/>
    <div id="mini-games" className="worlds-editorial">
      <div><span>JUWA3X ORIGINALS</span><h2>Play in your browser</h2></div>
      <p>Spin the reels in Neon Sevens, roll dice in Lucky Sum or match cards in Midnight Pairs. These three browser games were created for JUWA3X. Your points expire when you switch games or refresh the page.</p>
      <a href="#game-library">Back to the gallery ↑</a>
    </div>
    <MiniArcade/>
    <section className="worlds-faq">
      <p className="eyebrow">BEFORE YOU PLAY</p>
      <h2>Juwa game questions</h2>
      <details><summary>Are these the actual Juwa777 games?</summary><p>Selecting a cover opens a guide. Check the Juwa 777 app for the titles available to your account. Neon Sevens, Lucky Sum, and Midnight Pairs are extra browser games on this page. They do not open the Juwa777 app.</p></details>
      <details><summary>Can I win money or redeem my score?</summary><p>No. The mini-games on this page have no wagers, purchases, cash prizes or redemption options. Points exist only as a session score and have no real-world value. Clash Casino is a separate sponsor. Your mini-game scores stay on JUWA3X.</p></details>
      <details><summary>Do I need an account, app or download?</summary><p>No. The mini-games run in this browser on desktop and mobile. No account or app installation is needed. Your progress is not saved after leaving a game or refreshing the page.</p></details>
      <details><summary>Where do the game names and categories come from?</summary><p>Juwa777 groups its games into slots, fish shooting games, and keno. We use the same filters for the {collection.length - freshCovers.size} titles we matched on the <a className="gallery-source" href="https://www.juwa777.com/games">Juwa777 game list</a>. Gallery additions shows {freshCovers.size} more covers whose game types we haven’t confirmed. The <Link prefetch={false} href="/journal/juwa-777-games">Juwa games guide</Link> walks through each category.</p></details>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'CollectionPage',name:'Juwa Games',description:'Juwa777 game covers, category guides, and original free browser mini-games.',url:origin+'/games',breadcrumb:{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:origin},{'@type':'ListItem',position:2,name:'Juwa Games',item:origin+'/games'}]},hasPart:['Neon Sevens','Lucky Sum','Midnight Pairs'].map(name=>({'@type':'VideoGame',name,gamePlatform:'Web browser',playMode:'SinglePlayer',isAccessibleForFree:true,author:{'@type':'Organization',name:'JUWA3X'}}))})}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'ItemList',name:'Juwa777 game covers',numberOfItems:collection.length,itemListElement:collection.map(([slug,title],i)=>({'@type':'ListItem',position:i+1,name:title,url:origin+coverHref(slug),image:origin+'/art/'+slug+'.png'}))})}}/>
  </main>;
}
