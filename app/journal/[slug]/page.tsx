import Link from 'next/link';
import {articles} from '../../stories';
import {notFound,permanentRedirect} from 'next/navigation';
import {pageMeta,origin,jsonLd} from '../../seo';
import DownloadGuide from '../../download-guide';
import {sponsor} from '../../sponsor';

const slugAliases: Record<string,string> = {
  'character-design': 'color-of-play',
  'reel-design': 'juwa-slots',
  'underwater-worlds': 'juwa-fish-games',
  'three-game-formats': 'juwa-777-games',
};

export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const resolved=slugAliases[slug] || slug;
  const a=articles.find(a=>a.slug===resolved);
  if(!a)return {title:'Story not found | juwa3x.com',robots:{index:false,follow:false}};
  const meta=pageMeta(a.title+' | JUWA3X',a.description,'/journal/'+resolved,a.image.endsWith('.svg')?undefined:a.image);
  return {...meta,openGraph:{...meta.openGraph,type:'article',authors:['JUWA3X Editorial']}};
}

export default async function Article({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  if(slug === 'how-juwa777-can-refresh-your-mind') permanentRedirect('/faq#session-limits');
  if(slugAliases[slug])permanentRedirect('/journal/'+slugAliases[slug]);
  const a=articles.find(a=>a.slug===slug);
  if(!a)notFound();
  const relatedSlugs: Record<string, string[]> = {
    'what-is-juwa777': ['juwa777-download-guide', 'juwa777-login'],
    'juwa777-download-guide': ['juwa777-login', 'juwa777-app-troubleshooting'],
    'juwa777-login': ['juwa777-download-guide', 'juwa-2-vs-juwa-777'],
    'juwa-2-vs-juwa-777': ['what-is-juwa777', 'juwa777-download-guide'],
    'juwa777-no-deposit-bonus': ['what-is-juwa777', 'juwa777-login'],
    'juwa777-app-troubleshooting': ['juwa777-download-guide', 'juwa777-login'],
    'juwa-slots': ['liberty-nudge', 'reading-game-claims', 'juwa-777-games'],
    'liberty-nudge': ['juwa-slots', 'reading-game-claims'],
    'reading-game-claims': ['liberty-nudge', 'juwa777-no-deposit-bonus'],
    'color-of-play': ['juwa-777-games', 'reading-game-claims'],
    'juwa-fish-games': ['juwa-777-games', 'juwa-slots', 'juwa-keno'],
    'juwa-keno': ['juwa-777-games', 'juwa-slots', 'juwa-fish-games'],
    'juwa-777-games': ['color-of-play', 'juwa-slots', 'juwa-fish-games', 'juwa-keno'],
  };
  const related=(relatedSlugs[slug] || []).map(id=>articles.find(x=>x.slug===id)).filter((item): item is typeof articles[number] => Boolean(item));
  const fallbackRelated=articles.filter(x=>x.slug!==slug).slice(0,2);
  const keepExploring=related.length ? related : fallbackRelated;
  const coverComparison = a.comparison && (
    <div className="cover-comparison">
      {a.comparison.map(item => (
        <figure key={item.src}>
          <img src={item.src} alt={item.alt} width={245} height={178} decoding="async"/>
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
  const isDownloadGuide=slug==='juwa777-download-guide';
  const isHelpGuide=['juwa777-login','juwa777-app-troubleshooting','juwa-2-vs-juwa-777','what-is-juwa777'].includes(slug);
  const isBonusGuide=slug==='juwa777-no-deposit-bonus';
  return (
    <main className={'article wrap'+(isDownloadGuide?' download-article':'')}>
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link prefetch={false} href="/">Home</Link> / <Link prefetch={false} href="/blog">Blog</Link> / <span aria-current="page">{a.title}</span></nav>
      <p className="eyebrow">{a.category} / {a.read} MIN READ</p>
      <h1>{a.title}</h1>
      {isDownloadGuide ? null : <p className="dek">{a.description}</p>}
      <p className="byline">By JUWA3X Editorial · Updated {a.reviewedAt ? new Date(a.reviewedAt+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}) : 'September 21, 2026'}</p>
      {!isDownloadGuide && !isHelpGuide && !isBonusGuide && (
        coverComparison && !a.afterSection ? coverComparison : <img className={'article-hero'+(a.image.startsWith('/art/')?' article-cover':'')} src={a.image} alt={a.alt}/>
      )}
      {isDownloadGuide ? <DownloadGuide/> : (
        <div className="article-body">
          {isHelpGuide && (
            <nav className="article-guides" aria-label="Help by topic">
              <Link prefetch={false} href="/journal/juwa777-download-guide">Download and setup</Link>
              {slug==='juwa777-login'
                ? <Link prefetch={false} href="/journal/juwa777-app-troubleshooting">App won’t open?</Link>
                : <Link prefetch={false} href="/journal/juwa777-login">Login help</Link>}
              {slug!=='juwa-2-vs-juwa-777' && <Link prefetch={false} href="/journal/juwa-2-vs-juwa-777">Compare versions</Link>}
            </nav>
          )}
          {a.comparison && (
            <Link prefetch={false} className="read-link gallery-jump" href="/games#game-library">
              Search the game gallery →
            </Link>
          )}
          {a.sections.map(([title,body])=>(
            <section key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
              {isBonusGuide && title === 'Why do Juwa pages give different answers?' && (
                <nav className="article-guides" aria-label="Juwa 777 bonus sources">
                  <a href="https://www.juwa777.com/faq">Juwa777 FAQ ↗</a>
                  <a href="https://www.juwa777.com/blog-juwa-no-deposit-bonus">January 2025 bonus article ↗</a>
                </nav>
              )}
              {isBonusGuide && title === 'What does the Clash Casino banner mean?' && (
                <aside>
                  <strong>Sponsored · {sponsor.headline}</strong>
                  <p>{sponsor.details} {sponsor.eligibility}</p>
                  <a href={sponsor.terms} target="_blank" rel="sponsored noopener noreferrer">Read Clash Casino’s terms, section 5 ↗</a>
                </aside>
              )}
              {a.afterSection === title && coverComparison}
              {a.figures?.filter(figure=>figure.section===title).map(figure=>(
                <figure key={figure.src} className="article-shot">
                  <img src={figure.src} alt={figure.alt} loading="lazy"/>
                  <figcaption>{figure.caption}</figcaption>
                </figure>
              ))}
            </section>
          ))}
        </div>
      )}
      <div className={isDownloadGuide?'article-body download-guide-foot':'article-body'}>
        {a.sourceUrl && <aside><a href={a.sourceUrl} rel="noreferrer" target="_blank">{a.sourceTitle}</a></aside>}
        <nav className="article-guides" aria-label="More Juwa 777 resources">
          <Link prefetch={false} href="/games">Browse games</Link>
          <Link prefetch={false} href="/faq">FAQ</Link>
          <Link prefetch={false} href="/contact">Support options</Link>
        </nav>
        <h2>Keep exploring</h2>
        {keepExploring.map(r=><p key={r.slug}><Link prefetch={false} className="read-link" href={'/journal/'+r.slug}>{r.title} →</Link></p>)}
        <Link prefetch={false} className="button" href="/blog">Back to all stories →</Link>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'BlogPosting',headline:a.title,description:a.description,image:origin+a.image,mainEntityOfPage:origin+'/journal/'+a.slug,author:{'@type':'Organization',name:'JUWA3X Editorial',url:origin+'/about'},publisher:{'@type':'Organization',name:'JUWA3X',url:origin},dateModified:a.reviewedAt || '2026-09-21'})}}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:origin},{'@type':'ListItem',position:2,name:'Blog',item:origin+'/blog'},{'@type':'ListItem',position:3,name:a.title,item:origin+'/journal/'+a.slug}]})}}/>
    </main>
  );
}
