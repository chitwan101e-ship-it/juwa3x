import {notFound, permanentRedirect} from 'next/navigation';
import {legacyCoverSlugs} from '../../game-notes';
import {coverHref} from '../../games';

export default async function GameNotePage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  if (!legacyCoverSlugs.has(slug)) notFound();
  permanentRedirect(coverHref(slug));
}
