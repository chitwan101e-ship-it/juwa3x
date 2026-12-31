import {articles} from '../../stories';
import {notFound} from 'next/navigation';
import {pageMeta,origin,jsonLd} from '../../seo';
import DownloadGuide from '../../download-guide';

export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const a=articles.find(a=>a.slug===slug);
  if(!a)return {title:'Story not found | juwa3x.com',robots:{index:false,follow:false}};
  const meta=pageMeta(a.title+' | juwa3x.com',a.description,'/journal/'+slug,a.image);
  return {...meta,openGraph:{...meta.openGraph,type:'article',authors:['JUWA3X Editorial']}};
}

export default async function Article({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const a=articles.find(a=>a.slug===slug);
  if(!a)notFound();
  const relatedSlugs: Record<string, string[]> = {
    'what-is-juwa777': ['juwa777-download-guide', 'juwa777-login'],
    'juwa777-download-guide': ['juwa777-login', 'juwa777-app-troubleshooting'],
    'juwa777-login': ['juwa777-download-guide', 'juwa-2-vs-juwa-777'],
    'juwa-2-vs-juwa-777': ['what-is-juwa777', 'juwa777-download-guide'],
    'juwa777-no-deposit-bonus': ['what-is-juwa777', 'juwa777-login'],
    'juwa777-app-troubleshooting': ['juwa777-download-guide', 'juwa777-login'],
    'reel-design': ['three-game-formats', 'underwater-worlds'],
    'underwater-worlds': ['three-game-formats', 'reel-design'],
    'three-game-formats': ['reel-design', 'underwater-worlds'],
  };
  const related=(relatedSlugs[slug] || []).map(id=>articles.find(x=>x.slug===id)).filter((item): item is typeof articles[number] => Boolean(item));
  const fallbackRelated=articles.filter(x=>x.slug!==slug).slice(0,2);
  const keepExploring=related.length ? related : fallbackRelated;
  const isDownloadGuide=slug==='juwa777-download-guide';
  return (
    <main className={'article wrap'+(isDownloadGuide?' download-article':'')}>
      <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / <span>{a.category}</span></nav>
      <p className="eyebrow">{a.category} / {a.read} MIN READ</p>
      <h1>{a.title}</h1>
      {isDownloadGuide ? null : <p className="dek">{a.description}</p>}
      <p className="byline">By JUWA3X Editorial · Updated {a.reviewedAt ? new Date(a.reviewedAt+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}) : 'September 21, 2026'}</p>
      {isDownloadGuide ? null : <img className="article-hero" src={a.image} alt={a.alt}/>}
      {isDownloadGuide ? <DownloadGuide/> : (
        <div className="article-body">
          {a.sections.map(([title,body])=>(
            <section key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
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
        <aside>{a.sourceUrl?.includes('youtu') ? <><a href={a.sourceUrl} rel="noreferrer" target="_blank">{a.sourceTitle}</a>. </> : <><a href="/game-worlds">Juwa777 games</a>. </>}<a href="/contact">Contact & support</a>.</aside>
        <p><a className="read-link" href="/game-worlds">Explore the full game gallery & free mini-games →</a></p>
        <nav className="article-guides" aria-label="Related Juwa 777 guides">{[['/journal/what-is-juwa777','What is Juwa'],['/faq','Juwa 777 FAQ'],['/journal/juwa777-download-guide','Download Juwa 777'],['/journal/juwa777-login','Juwa 777 login'],['/journal/juwa-2-vs-juwa-777','Juwa 2.0'],['/journal/reel-design','Juwa777 slots'],['/journal/underwater-worlds','Fish games'],['/journal/juwa777-app-troubleshooting','Troubleshooting'],['/game-worlds','Juwa777 games']].filter(([href])=>href!=='/journal/'+slug).map(([href,label])=><a key={href} href={href}>{label}</a>)}</nav>
        <h2>Keep exploring</h2>
        {keepExploring.map(r=><p key={r.slug}><a className="read-link" href={'/journal/'+r.slug}>{r.title} →</a></p>)}
        <a className="button" href="/blog">Back to all stories →</a>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'BlogPosting',headline:a.title,description:a.description,image:origin+a.image,mainEntityOfPage:origin+'/journal/'+a.slug,author:{'@type':'Organization',name:'JUWA3X Editorial',url:origin+'/about'},publisher:{'@type':'Organization',name:'JUWA3X',url:origin},dateModified:a.reviewedAt || '2026-09-21'})}}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:origin},{'@type':'ListItem',position:2,name:'Blog',item:origin+'/blog'},{'@type':'ListItem',position:3,name:a.title,item:origin+'/journal/'+a.slug}]})}}/>
    </main>
  );
}
