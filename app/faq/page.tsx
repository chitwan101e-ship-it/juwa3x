import Link from 'next/link';
import SupportFaq, {groups} from '../support-faq';
import {pageMeta, origin, jsonLd} from '../seo';

export const metadata = pageMeta(
  'Juwa 777 FAQ | Download, Login, APK & App Help | JUWA3X',
  'Juwa 777 FAQ on JUWA3X: Android APK, iPhone install, player login, Juwa 2.0, slots, fish games, and keno. 18+.',
  '/faq',
);

export default function FaqPage() {
  const mainEntity = groups.flatMap(group => group.items.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {'@type': 'Answer', text: answer},
  })));
  return (
    <main className="wrap contact-page">
      <p className="eyebrow">JUWA3X FAQ</p>
      <h1>Juwa 777 FAQ</h1>
      <p className="dek">Find <Link prefetch={false} href="/journal/juwa777-download-guide">Android and iPhone setup instructions</Link>, <Link prefetch={false} href="/journal/juwa777-login">player login help</Link> and answers about the games. JUWA3X is an independent guide.</p>
      <SupportFaq/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        url: origin + '/faq',
        mainEntity,
      })}}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: origin},
          {'@type': 'ListItem', position: 2, name: 'Juwa777 FAQ', item: origin + '/faq'},
        ],
      })}}/>
    </main>
  );
}
