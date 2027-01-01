import {GuideArt} from '../guide-art';
import {GuideList} from './guide-list';
import {pageMeta,origin,jsonLd} from '../seo';
import {articles} from '../stories';

export const metadata = pageMeta(
  'Juwa 777 Guides | Setup, Login & Games | JUWA3X',
  'Browse Juwa 777 guides for Android and iPhone setup, login help, Juwa 2.0, slots, fish games, keno, bonus terms and troubleshooting. 18+.',
  '/blog',
);

export default function Blog() {
  return (
    <main className="wrap blog-page">
      <div className="guide-intro">
        <div>
          <p className="eyebrow">JUWA3X LIBRARY</p>
          <h1>Juwa 777 <em>guides</em></h1>
        </div>
        <p>Set up the app, fix a login problem or identify a game from a screenshot.</p>
      </div>
      <GuideList items={articles.map((a,i) => ({
        topic: a.category,
        card: (
          <a className="story" href={'/journal/'+a.slug} key={a.slug}>
            <GuideArt story={a} priority={i===0}/>
            <div className="story-copy">
              <p className="eyebrow">{a.category} · {a.read} MIN READ</p>
              <h2>{a.title}</h2>
              <p>{a.description}</p>
              <span className="read-link">Read guide →</span>
            </div>
          </a>
        ),
      }))}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({
        '@context':'https://schema.org','@type':'CollectionPage',name:'Juwa 777 guides | JUWA3X',url:origin+'/blog',
        hasPart:articles.map(a=>({'@type':'BlogPosting',headline:a.title,url:origin+'/journal/'+a.slug,image:origin+a.image})),
      })}}/>
    </main>
  );
}
